"""Local, step-driven FetchBench++ GUI pilot. No hardware or leaderboard output."""

import math
import importlib.util
import time
from pathlib import Path

import numpy as np
from scipy.ndimage import binary_dilation, binary_erosion, maximum_filter, minimum_filter
from scipy.spatial.transform import Rotation

import fetchbench_protocol as fb
from fetchbench_protocol.constants import FR3_Q_MAX, FR3_Q_MIN, FR3_V_MAX, PUBLIC_TASKS, _core
from fetchbench_protocol.runtime.orchestrator import _solve_fr3_dls_ik


CASES = {
    "desk": ("RigidObjDesk_0", 3),
    "drawer": ("RigidObjDrawer_0", 0),
    "basket": ("RigidObjRoundTable_0", 0),
    "shelf": ("RigidObjDeskWall_0", 0),
}
PUBLIC_CASES = {
    (scene, task): next((alias for alias, pair in CASES.items() if pair == (scene, task)),
                        f"{scene}__t{task}")
    for scene, task in PUBLIC_TASKS
}
CASES.update({alias: pair for pair, alias in PUBLIC_CASES.items()})
CAMERAS = {"external": "cam_iso_left", "wrist": "cam_top"}
SIDE = 512
PAD_OFFSET = 0.1034
STANDOFF = 0.060
TICK_LIMIT = 350 * 3
STEPS_MM = (5, 10, 20, 40, 60, 100)
RAW_ACTIONS = ("step", "rotate", "open", "close")
TOOL_ACTIONS = ("approach", "align", "home")
WRIST_OFFSET = np.array([0.068, 0.0, 0.022])
WRIST_UP = np.array([0.9836, 0.0, 0.1803])
WRIST_UP /= np.linalg.norm(WRIST_UP)
WRIST_RIGHT = np.array([0.0, 1.0, 0.0])
WRIST_ROTATION = np.column_stack((WRIST_RIGHT, WRIST_UP, np.cross(WRIST_RIGHT, WRIST_UP)))


class InvalidAction(ValueError):
    pass


def backproject(depth, column, row, fovy, rotation, origin):
    height, width = depth.shape
    if not (type(column) is int and type(row) is int and 0 <= column < width and 0 <= row < height):
        raise InvalidAction("请选择画面内的像素")
    distance = float(depth[row, column])
    if not 0.015 < distance < 2.5:
        raise InvalidAction("该点没有有效深度，请重新选点")
    focal = height / (2 * math.tan(math.radians(fovy) / 2))
    ray = [(column - (width - 1) / 2) / focal, ((height - 1) / 2 - row) / focal, -1.0]
    return origin + distance * (rotation @ ray)


def hand_pose(joints):
    return np.array(_core.hand_pose(joints), dtype=float)


def tool_center(pose):
    return pose[:3, 3] + PAD_OFFSET * pose[:3, 2]


def carried_pixels(rgb, depth):
    red, green, blue = rgb.astype(float).transpose(2, 0, 1)
    colored = (red > 60) & (red > green * 1.6) & (red > blue * 1.6)
    consistent = maximum_filter(depth, size=3) - minimum_filter(depth, size=3) < 0.012
    interior = binary_erosion(colored, structure=np.ones((3, 3), dtype=bool)) & consistent
    return interior, binary_dilation(colored)


def pregrasp(point, direction, angle):
    if type(angle) is not int or angle not in range(-90, 91, 15):
        raise InvalidAction("夹爪角度应为 −90° 至 90° 的 15° 倍数")
    if direction not in ("top", "front"):
        raise InvalidAction("未知接近方向")
    base = np.diag([1.0, -1.0, -1.0])
    if direction == "front":
        base = Rotation.from_euler("y", -90, degrees=True).as_matrix() @ base
    pose = np.eye(4)
    pose[:3, :3] = base @ Rotation.from_euler("z", angle, degrees=True).as_matrix()
    pose[:3, 3] = point - (STANDOFF + PAD_OFFSET) * pose[:3, 2]
    return pose


def retime(path, start, target):
    path = np.asarray(path, dtype=float)
    if (path.ndim != 2 or path.shape[1] != 7 or len(path) < 2 or not np.isfinite(path).all()
            or not np.allclose(path[0], start, atol=1e-3)
            or np.any(path < FR3_Q_MIN) or np.any(path > FR3_Q_MAX)):
        raise InvalidAction("规划轨迹不满足初始位置或关节限制")
    end = hand_pose(path[-1])
    angular = Rotation.from_matrix(end[:3, :3].T @ target[:3, :3]).magnitude()
    if np.linalg.norm(end[:3, 3] - target[:3, 3]) > 0.005 or angular > 0.05:
        raise InvalidAction("规划终点偏差超过 5 mm 或 0.05 rad")
    intervals = np.max(np.abs(np.diff(path, axis=0)) / FR3_V_MAX, axis=1)
    times = np.r_[0.0, np.cumsum(intervals)]
    duration = times[-1]
    count = max(12, math.ceil(60 * duration * 2))
    phase = np.linspace(0, np.pi, count + 1)[1:]
    sample = (0.5 - 0.5 * np.cos(phase)) * duration
    return np.column_stack([np.interp(sample, times, column) for column in path.T])


def incremental_move(joints, delta, rotation_vector, *, straight=True):
    pose = hand_pose(joints)
    center = tool_center(pose)
    count = max(2, math.ceil(np.linalg.norm(delta) / 0.003),
                math.ceil(np.linalg.norm(rotation_vector) / 0.025))
    if not straight and not np.any(rotation_vector):
        target = pose.copy()
        target[:3, 3] += delta
        end = _solve_fr3_dls_ik(target, joints)
        if end is None:
            raise InvalidAction("平移终点不可达，请减小步长")
        ticks = max(count, math.ceil(60 * np.max(np.abs(end - joints) / FR3_V_MAX)))
        return np.linspace(joints, end, ticks + 1)[1:]
    path = []
    for fraction in np.linspace(0, 1, count + 1)[1:]:
        target = pose.copy()
        target[:3, :3] = pose[:3, :3] @ Rotation.from_rotvec(rotation_vector * fraction).as_matrix()
        target[:3, 3] = center + fraction * delta - PAD_OFFSET * target[:3, 2]
        solution = _solve_fr3_dls_ik(target, joints)
        if solution is None:
            raise InvalidAction("增量动作不可达，请减小步长")
        ticks = max(1, math.ceil(60 * np.max(np.abs(solution - joints) / FR3_V_MAX)))
        path.extend(np.linspace(joints, solution, ticks + 1)[1:])
        joints = solution
    return np.asarray(path)


def available_modes(curobo_worker=None):
    modes = ["raw"]
    if importlib.util.find_spec("vamp") and importlib.util.find_spec("vamp_adapter"):
        modes.append("vamp")
    if curobo_worker or (importlib.util.find_spec("curobo") and importlib.util.find_spec("curobo_v2_fast_adapter")):
        modes.append("curobo_v2_fast")
    return modes


def load_planner(mode):
    if mode == "vamp":
        from vamp_adapter import VAMPPlannerAdapter
        return VAMPPlannerAdapter(max_iterations=120000, point_radius_m=0.006)
    if mode == "curobo_v2_fast":
        import torch
        from curobo_v2_fast_adapter import CuRoboV2FastPlanner

        if not hasattr(torch.cuda.get_device_properties(0), "shared_memory_per_block"):
            from cuda.bindings import runtime
            from curobo._src.cost import cost_self_collision
            from curobo._src.curobolib.backends.cuda_core_backend import geometry

            def shared_memory(device):
                index = torch.device(device).index
                status, size = runtime.cudaDeviceGetAttribute(
                    runtime.cudaDeviceAttr.cudaDevAttrMaxSharedMemoryPerBlockOptin,
                    torch.cuda.current_device() if index is None else index,
                )
                if status != runtime.cudaError_t.cudaSuccess:
                    raise RuntimeError(f"CUDA shared memory query failed: {status}")
                return size

            geometry.get_device_max_shared_memory = shared_memory
            cost_self_collision.get_device_max_shared_memory = shared_memory
        return CuRoboV2FastPlanner()
    raise InvalidAction("未知规划器")


def request_path(planner, ticks, cloud, held, width, target, joints, returning):
    observation = fb.Observation(fb.ObservationKind.PARTIAL_PC, cloud, np.empty((0, 3)),
                                 finger_m=width, pre_offset_m=0.0)
    goal = fb.GraspPose(target[:3, 3], target[:3, :3]).to_pq7_wxyz()[None, :]
    request = dict(query_id=str(ticks), track=fb.Track.MOTION_PLANNING,
                   observation=observation, q_start=joints, deadline_ms=10000)
    if returning:
        context = fb.GraspContext(width, hand_pose(joints), 0., held)
        result = planner.plan_retrieval(fb.RetrievalRequest(
            **request, goal_poses_pq7=goal, grasp_context=context,
        ))
    else:
        result = planner.plan_approach(fb.ApproachRequest(**request, permitted_goals=goal))
    return (result.path if result.found else None), result.reason


class ConsoleSim:
    def __init__(self, assets_root: Path, curobo_worker=None, *, straight=True, adjustable=True):
        self.env = fb.MuJoCoSimBackend(assets_root=assets_root, camera_width=SIDE, camera_height=SIDE)
        self.auditor = fb.ExactAuditor()
        self.planners = {}
        self.worker = curobo_worker
        self.straight = straight
        self.adjustable = adjustable

    def reset(self, case, mode="raw"):
        if mode not in ("raw", "vamp", "curobo_v2_fast") or case not in tuple(CASES):
            raise InvalidAction("未知任务或模式")
        if mode == "curobo_v2_fast" and self.worker:
            self.worker.warmup()
        elif mode != "raw" and mode not in self.planners:
            planner = load_planner(mode)
            planner.warmup()
            self.planners[mode] = planner
        if self.worker and mode != "curobo_v2_fast":
            self.worker.close()
        scene, task = CASES[case]
        self.env.load_scene(scene, 4, fb.ObservationKind.PARTIAL_PC)
        initial = self.env.reset_task(task)
        if initial.category != PUBLIC_TASKS[scene, task] or self.env._last_settle_diag["dropped"]:
            raise RuntimeError("Unexpected task category or unstable initial scene")
        self.case = case
        self.mode = mode
        self.home = initial.q_init.copy()
        self.grip = 0.04
        self.env._renderer = self.env._mj.Renderer(self.env._model, SIDE, SIDE)
        self.history = [self.env._data.qpos.copy()]
        self.contact_ticks = 0
        self.grasp_frame = None
        self.attachment = None
        self.approach_clear = True
        self.frames = {}
        self.plan_log = []

    @property
    def ticks(self):
        return len(self.history) - 1

    def _place_wrist(self):
        """Repurpose the unused world top camera, without recompiling or patching MuJoCo."""
        model, data = self.env._model, self.env._data
        index = model.camera(CAMERAS["wrist"]).id
        hand = data.body("panda_hand")
        rotation = hand.xmat.reshape(3, 3)
        model.cam_pos[index] = hand.xpos + rotation @ WRIST_OFFSET
        model.cam_quat[index] = np.roll(Rotation.from_matrix(rotation @ WRIST_ROTATION).as_quat(), 1)
        model.cam_fovy[index] = 72
        self.env._mj.mj_camlight(model, data)

    def observe(self):
        self._place_wrist()
        renderer = self.env._renderer
        images = {}
        for view, name in CAMERAS.items():
            renderer.update_scene(self.env._data, camera=name)
            images[view] = renderer.render().copy()
            renderer.enable_depth_rendering()
            try:
                renderer.update_scene(self.env._data, camera=name)
                depth = renderer.render().copy()
            finally:
                renderer.disable_depth_rendering()
            camera = self.env._data.camera(name)
            self.frames[view] = (depth, self.env._model.camera(name).fovy[0],
                                 camera.xmat.copy().reshape(3, 3), camera.xpos.copy())
        self.images = images
        return images

    def _obstacles(self):
        renderer = self.env._renderer
        clouds = []
        carried = []
        exclusions = []
        pose = hand_pose(self.env._data.qpos[:7])
        for view, name in CAMERAS.items():
            depth, fovy, rotation, origin = self.frames[view]
            renderer.enable_segmentation_rendering()
            try:
                renderer.update_scene(self.env._data, camera=name)
                geom = renderer.render()[:, :, 0]
            finally:
                renderer.disable_segmentation_rendering()
            valid = (depth > 0.015) & (depth < 2.5) & (geom >= 0) & ~np.isin(geom, list(self.env._robot_geom_ids))
            rows, cols = np.nonzero(valid)
            scale = 2 * math.tan(math.radians(fovy) / 2) / SIDE
            rays = np.column_stack(((cols - (SIDE - 1) / 2) * scale,
                                    ((SIDE - 1) / 2 - rows) * scale, -np.ones(len(rows))))
            points = (rays * depth[valid, None]) @ rotation.T + origin
            if self.grip < 0 and self.env._data.qpos[7:9].sum() > 0.003:
                interior, mask = carried_pixels(self.images[view], depth)
                carried.append(points[interior[valid]])
                exclusions.append(mask[valid])
            clouds.append(points)
        points = np.vstack(clouds)
        held = np.empty((0, 3))
        if carried:
            candidate = np.vstack(carried)
            if np.any(np.linalg.norm(candidate - tool_center(pose), axis=1) < 0.06):
                held = (candidate - pose[:3, 3]) @ pose[:3, :3]
                points = points[~np.concatenate(exclusions)]
        base = (np.linalg.norm(points[:, :2], axis=1) < 0.16) & (points[:, 2] < 0.08)
        cloud = points[~base].astype(np.float32)
        if not len(cloud):
            raise InvalidAction("没有有效障碍观测，未执行规划")
        return cloud, held[::max(1, math.ceil(len(held) / 2048))].astype(np.float32)

    def _plan(self, joints, target, returning):
        if not self.frames:
            raise InvalidAction("请先读取当前观测")
        cloud, held = self._obstacles()
        width = float(np.clip(self.env._data.qpos[7:9].mean(), 0.0, 0.04))
        params = dict(ticks=self.ticks, cloud=cloud, held=held, width=width,
                      target=target, joints=joints, returning=returning)
        started = time.monotonic()
        if self.mode == "curobo_v2_fast" and self.worker:
            path, reason = self.worker.plan(**params)
        else:
            path, reason = request_path(self.planners[self.mode], **params)
        self.plan_log.append({"op": "home" if returning else "approach",
                              "seconds": time.monotonic() - started, "points": len(cloud),
                              "held_points": len(held), "reason": reason})
        if path is None:
            raise InvalidAction(f"{self.mode} 未找到路径：{reason}")
        return retime(path, joints, target)

    def _point(self, action):
        view = action.get("view")
        if view not in tuple(CAMERAS) or view not in self.frames:
            raise InvalidAction("请选择相机")
        depth, fovy, rotation, origin = self.frames[view]
        return backproject(depth, action.get("column"), action.get("row"), fovy, rotation, origin)

    def _motion(self, action, joints):
        kind = action.get("op")
        if kind == "home":
            return self._plan(joints, hand_pose(self.home), True)
        pose = hand_pose(joints)
        if kind == "approach":
            if not self.adjustable and (action.get("direction") != "top" or action.get("angle") != 0):
                raise InvalidAction("固定姿态实验仅允许垂直零角度预抓")
            target = pregrasp(self._point(action), action.get("direction"), action.get("angle"))
            if self.grip < 0:
                raise InvalidAction("预抓前请先张爪")
            return self._plan(joints, target, False)
        if kind == "align":
            offset = self._point(action) - tool_center(pose)
            axis = pose[:3, 2]
            delta = offset - axis * np.dot(offset, axis)
            if np.linalg.norm(delta) > 0.10:
                raise InvalidAction("横向偏差超过 100 mm，请先到预抓位")
            return incremental_move(joints, delta, np.zeros(3), straight=self.straight)
        if kind == "rotate":
            if not self.adjustable:
                raise InvalidAction("固定姿态实验禁止主动调角")
            axis, degrees = action.get("axis"), action.get("degrees")
            if axis not in ("x", "y", "z") or type(degrees) is not int or abs(degrees) not in (5, 15):
                raise InvalidAction("无效旋转轴或角度")
            rotation = np.eye(3)["xyz".index(axis)] * math.radians(degrees)
            return incremental_move(joints, np.zeros(3), rotation)
        if kind == "step":
            axes = {"x": np.eye(3)[0], "y": np.eye(3)[1], "z": np.eye(3)[2], "tool": pose[:3, 2]}
            axis, distance = action.get("axis"), action.get("mm")
            if axis not in tuple(axes) or type(distance) is not int or abs(distance) not in STEPS_MM:
                raise InvalidAction("无效方向或步长")
            return incremental_move(joints, axes[axis] * distance / 1000, np.zeros(3), straight=self.straight)
        raise InvalidAction("未知动作")

    def _record(self):
        data = self.env._data
        self.history.append(data.qpos.copy())
        contact = min(self.env._finger_target_contact_forces()) > 1.0
        self.contact_ticks = self.contact_ticks + 1 if contact else 0
        if self.grasp_frame is None:
            self.approach_clear &= bool(self.env.eval_state().e)
            if self.contact_ticks >= 3:
                self.grasp_frame = self.ticks
                target = data.body("target_obj")
                world_from_target = np.eye(4)
                world_from_target[:3, :3] = target.xmat.reshape(3, 3)
                world_from_target[:3, 3] = target.xpos
                self.attachment = np.linalg.inv(hand_pose(data.qpos[:7])) @ world_from_target

    def execute(self, action):
        joints = self.env._data.qpos[:7].copy()
        kind = action.get("op")
        if kind not in RAW_ACTIONS and not (self.mode != "raw" and kind in TOOL_ACTIONS):
            raise InvalidAction("当前模式禁止该动作")
        if kind in ("open", "close"):
            count = 36 if kind == "open" else 75
            path = np.tile(joints, (count, 1))
            grip = 0.04 if kind == "open" else -0.025
        else:
            motion = self._motion(action, joints)
            path = np.vstack((motion, np.tile(motion[-1], (12, 1))))
            grip = self.grip
        if self.ticks + len(path) > TICK_LIMIT:
            raise InvalidAction("本动作超出剩余仿真步数，请结束本次尝试")
        for index, command in enumerate(path):
            finger = max(grip, self.grip - (index // 3 + 1) * 0.004)
            self.env._step_control(command, finger)
            self._record()
        self.grip = grip
        self.frames = {}

    def telemetry(self):
        positions = self.env._data.qpos
        center = tool_center(hand_pose(positions[:7]))
        return {"ticks": self.ticks, "limit": TICK_LIMIT, "xyz": np.round(1000 * center).astype(int).tolist(),
                "width": round(1000 * float(positions[7:9].sum()), 1)}

    def evaluate(self):
        """Post-episode diagnostics only. Never feed target state or audits to the controller."""
        history = np.array(self.history)
        split = self.grasp_frame if self.grasp_frame is not None else self.ticks
        phases = {"approach": self.auditor.audit_phase(
            "approach", history[:split + 1, :7], self.env._gt_static_ret,
            fingers=history[:split + 1, 7:9], num_threads=2,
        )}
        if split < self.ticks:
            phases["retrieval"] = self.auditor.audit_phase(
                "retrieval", history[split:, :7], self.env._gt_static_ret,
                fingers=history[split:, 7:9], carried_mesh_path=self.env._carried_mesh_path,
                hand_from_object=self.attachment, num_threads=2,
            )
        flags = self.env.eval_state()
        clean = all(not report.col_steps and not report.limit_violated for report in phases.values())
        return {
            "pilot_pass": bool(clean and flags.official_zxe and self.approach_clear and self.contact_ticks >= 3),
            "pilot_only": True, "protocol_sdk": fb.__version__, "backend": self.env.backend_name(),
            "vamp_identity": self.planners["vamp"].identity() if self.mode == "vamp" else None,
            "planning": self.plan_log,
            "mesh_source": self.auditor.mesh_source, "settling": self.env._last_settle_diag,
            "ticks": self.ticks, "grasp_frame": self.grasp_frame, "holding": self.contact_ticks >= 3,
            "lift": bool(flags.z), "retrieved": bool(flags.x), "disturbance_ok": bool(flags.e),
            "approach_disturbance_ok": self.approach_clear,
            "audit": {phase: report.to_full_dict() for phase, report in phases.items()},
        }
