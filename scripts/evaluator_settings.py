"""Effective FetchBench controller and eval() settings for signed captures (Python 3.8+)."""
LOCKED_CONTROLLER = {
    "velocity_scale": 0.1,
    "attach_object_z_offset": 0.0025,
    "gripper_control_type": "velocity",
    "gripper_steps": 90,
    "finger_effort_limits": [140.0, 140.0],
    "thresholds": {"z_threshold": 0.28, "x_threshold": 0.15, "e_threshold": 0.10},
    "motion_interpolation_dt": 0.01,
    "num_step_repeat_per_plan_dt": 2,
}
