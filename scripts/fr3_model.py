"""FetchBench's pinned seven-axis robot, including the fixed panda_hand transform."""
import hashlib
import math
from pathlib import Path
from xml.etree import ElementTree

import numpy as np

MODEL = Path(__file__).resolve().parents[1] / "protocols/robot/franka_r3_cvx.urdf"
URDF_SHA256 = "23ef0f40b7ceb91eb67eaee1149c34ae86a5f5a88c3ad5d592ee5d6df2791e1b"


def load_chain(path):
    data = path.read_bytes()
    if hashlib.sha256(data).hexdigest() != URDF_SHA256:
        raise ValueError("FetchBench robot URDF differs from the pinned upstream asset")
    joints = {j.get("name"): j for j in ElementTree.fromstring(data).findall("joint")}
    return [joints["panda_joint%d" % i] for i in range(1, 8)] + [joints["panda_hand_joint"]]


CHAIN = load_chain(MODEL)
Q_MIN, Q_MAX = np.array([[j.find("limit").get(k) for k in ("lower", "upper")]
                         for j in CHAIN[:7]], dtype=np.float32).T


def rotation(axis, angle):
    """Right-handed rotation about a unit axis."""
    x, y, z = axis
    skew = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]])
    return np.eye(3) + np.sin(angle) * skew + (1 - np.cos(angle)) * (skew @ skew)


def link_poses(q):
    """Rigid link transforms from the simulator URDF, in its robot-base frame."""
    q = np.asarray(q, dtype=float).reshape(7)
    pose = np.eye(4)
    poses = {"panda_link0": pose}
    for index, joint in enumerate(CHAIN):
        origin = joint.find("origin")
        roll, pitch, yaw = map(float, origin.get("rpy").split())
        joint_pose = np.eye(4)
        joint_pose[:3, 3] = np.fromstring(origin.get("xyz"), sep=" ")
        rot = rotation([0, 0, 1], yaw) @ rotation([0, 1, 0], pitch) @ rotation([1, 0, 0], roll)
        if index < 7:
            rot = rot @ rotation(np.fromstring(joint.find("axis").get("xyz"), sep=" "), q[index])
        joint_pose[:3, :3] = rot
        pose = pose @ joint_pose
        poses[joint.find("child").get("link")] = pose
    return poses



def hand_pose(q):
    return link_poses(q)["panda_hand"]


def collision_poses(q, fingers, attachment=None):
    poses = link_poses(q)
    hand = poses["panda_hand"]
    for distance, side, sign in zip(fingers, ("left", "right"), (1, -1)):
        tf = np.eye(4)
        tf[:3, 3] = [0, sign * distance, 0.0584]
        if sign < 0:
            tf[:3, :3] = rotation([0, 0, 1], np.pi)
        poses["panda_" + side + "finger"] = hand @ tf
    if attachment is not None:
        poses["carried_object"] = hand @ attachment
    return poses


def match_goal(q, targets, phase, pre_offset):
    """Return the index of an authorized target reached by this endpoint."""
    targets = np.asarray(targets, dtype=float).reshape(-1, 7)
    if phase == "retrieval":
        matches = np.max(np.abs(targets - q), axis=1) <= 0.001
    else:
        hand = hand_pose(q)
        matches = []
        for x, y, z, w, i, j, k in targets:
            quat = np.array([w, i, j, k])
            if not np.isclose(np.linalg.norm(quat), 1, atol=1e-4):
                raise ValueError("invalid grasp quaternion")
            v = quat[1:] / np.linalg.norm(quat)
            sx, sy, sz = v
            skew = np.array([[0, -sz, sy], [sz, 0, -sx], [-sy, sx, 0]])
            R = np.eye(3) + 2 * (w / np.linalg.norm(quat) * skew + skew @ skew)
            error = (np.trace(R.T @ hand[:3, :3]) - 1) / 2
            point = np.array([x, y, z]) - pre_offset * R[:, 2]
            matches.append(np.linalg.norm(hand[:3, 3] - point) <= 0.005 and
                           math.acos(np.clip(error, -1, 1)) <= 0.05)
    indices = np.flatnonzero(matches)
    return int(indices[0]) if len(indices) else None
