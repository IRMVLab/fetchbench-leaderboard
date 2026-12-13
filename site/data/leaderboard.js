window.FETCHBENCH_LOCAL_DATA = {
  "protocol_version": "2.0",
  "protocol_repo": "https://github.com/ZhouYixuanRobtic/fetchbench-protocol",
  "protocol_tag": "v2.0.0",
  "production_ready": true,
  "denominator": 52,
  "categories": {
    "on_table": 4,
    "in_drawer": 8,
    "on_shelf": 22,
    "in_basket": 18
  },
  "entries": [
    {
      "meta": {
        "submission_id": "graspgen-curobo-v2-fast-1451-full-pc",
        "method_name": "GraspGen + curobo_v2_fast (1451-sph)",
        "track": "joint_grasp_motion",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Adithyavairavan Murali",
          "Balakumar Sundaralingam",
          "Yu-Wei Chao",
          "Wentao Yuan",
          "Jun Yamada",
          "Mark Carlson",
          "Fabio Ramos",
          "Stan Birchfield",
          "Dieter Fox",
          "Clemens Eppner"
        ],
        "affiliation": "NVIDIA Research (combined pipeline via fetchbench-protocol v2.0.0)",
        "paper_url": "https://doi.org/10.1109/ICRA57385.2026.11696426",
        "repo_url": "https://github.com/NVlabs/GraspGen",
        "commit_sha": "2dd8852e1be60f5f9d277fafcc621835cdf59110",
        "source_ref": "refs/heads/main",
        "date": "2026-12-13",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7F72 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 120.8454715,
          "ik_med_ms": 0.0,
          "plan_med_ms": 916.6042245000001,
          "total_wall_med_ms": 1016.4957615000001
        },
        "notes": "Reference MuJoCo 4.1.0 (35 N) Track C combined pipeline: GraspGen (examples/graspgen_adapter.py) + 1,451-sphere curobo_v2_fast (examples/curobo_v2_fast_adapter.py)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 20,
          "pct": 40.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 16,
          "pct": 33.333333333333336,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 22,
            "pct": 42.30769230769231
          },
          "strict_cf_success": {
            "count": 17,
            "pct": 32.69230769230769
          },
          "pure_approach_ok": {
            "count": 50,
            "pct": 96.15384615384616
          },
          "pure_retrieval_ok": {
            "count": 27,
            "pct": 51.92307692307692
          },
          "app_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "ret_gt_mesh_col": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "official_zxe": {
            "count": 20,
            "pct": 38.46153846153846
          },
          "grasp_contact_ok": {
            "count": 38,
            "pct": 73.07692307692308
          },
          "retract_contact_ok": {
            "count": 38,
            "pct": 73.07692307692308
          }
        },
        "failure_buckets": {
          "success": 17,
          "physical_grasp_slip": 10,
          "retrieval_plan_fail": 12,
          "retrieval_collision": 7,
          "approach_plan_fail": 2,
          "approach_collision": 4,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 2,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 2,
              "pct": 50.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 5,
              "pct": 62.5
            },
            "strict_cf": {
              "count": 5,
              "pct": 62.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 11,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 8,
              "pct": 36.36363636363637
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 4,
              "pct": 22.22222222222222
            },
            "strict_cf": {
              "count": 2,
              "pct": 11.11111111111111
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 120.8454715,
          "ik_med_ms": 0.0,
          "plan_med_ms": 916.6042245000001,
          "total_wall_med_ms": 1016.4957615000001
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000314,
          "max_target_disp_m": 0.00552,
          "max_distractor_disp_m": 0.022393
        }
      },
      "phase_totals_ms": {
        "build": 5778.982041999998,
        "ik": 0.0,
        "plan": 50863.07893999999
      },
      "audit": "log",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "graspgen-curobo-v2-fast-1451-mesh",
        "method_name": "GraspGen + curobo_v2_fast (1451-sph)",
        "track": "joint_grasp_motion",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Adithyavairavan Murali",
          "Balakumar Sundaralingam",
          "Yu-Wei Chao",
          "Wentao Yuan",
          "Jun Yamada",
          "Mark Carlson",
          "Fabio Ramos",
          "Stan Birchfield",
          "Dieter Fox",
          "Clemens Eppner"
        ],
        "affiliation": "NVIDIA Research (combined pipeline via fetchbench-protocol v2.0.0)",
        "paper_url": "https://doi.org/10.1109/ICRA57385.2026.11696426",
        "repo_url": "https://github.com/NVlabs/GraspGen",
        "commit_sha": "2dd8852e1be60f5f9d277fafcc621835cdf59110",
        "source_ref": "refs/heads/main",
        "date": "2026-12-13",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7F72 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 158.1623505,
          "ik_med_ms": 0.0,
          "plan_med_ms": 564.010246,
          "total_wall_med_ms": 774.6374555
        },
        "notes": "Reference MuJoCo 4.1.0 (35 N) Track C combined pipeline: GraspGen (examples/graspgen_adapter.py) + 1,451-sphere curobo_v2_fast (examples/curobo_v2_fast_adapter.py)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 25,
          "pct": 50.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 20,
          "pct": 41.666666666666664,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 26,
            "pct": 50.0
          },
          "strict_cf_success": {
            "count": 22,
            "pct": 42.30769230769231
          },
          "pure_approach_ok": {
            "count": 49,
            "pct": 94.23076923076923
          },
          "pure_retrieval_ok": {
            "count": 27,
            "pct": 51.92307692307692
          },
          "app_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "ret_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "official_zxe": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "grasp_contact_ok": {
            "count": 40,
            "pct": 76.92307692307692
          },
          "retract_contact_ok": {
            "count": 37,
            "pct": 71.15384615384616
          }
        },
        "failure_buckets": {
          "success": 22,
          "physical_grasp_slip": 11,
          "retrieval_plan_fail": 12,
          "retrieval_collision": 4,
          "approach_plan_fail": 3,
          "approach_collision": 0,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 1,
              "pct": 25.0
            },
            "strict_cf": {
              "count": 1,
              "pct": 25.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 5,
              "pct": 62.5
            },
            "strict_cf": {
              "count": 5,
              "pct": 62.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 13,
              "pct": 59.09090909090909
            },
            "strict_cf": {
              "count": 11,
              "pct": 50.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 7,
              "pct": 38.888888888888886
            },
            "strict_cf": {
              "count": 5,
              "pct": 27.77777777777778
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 158.1623505,
          "ik_med_ms": 0.0,
          "plan_med_ms": 564.010246,
          "total_wall_med_ms": 774.6374555
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000314,
          "max_target_disp_m": 0.00552,
          "max_distractor_disp_m": 0.022393
        }
      },
      "phase_totals_ms": {
        "build": 8572.023333000001,
        "ik": 0.0,
        "plan": 48929.215475000005
      },
      "audit": "log",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "graspgen-curobo-v2-fast-1451-partial-pc",
        "method_name": "GraspGen + curobo_v2_fast (1451-sph)",
        "track": "joint_grasp_motion",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Adithyavairavan Murali",
          "Balakumar Sundaralingam",
          "Yu-Wei Chao",
          "Wentao Yuan",
          "Jun Yamada",
          "Mark Carlson",
          "Fabio Ramos",
          "Stan Birchfield",
          "Dieter Fox",
          "Clemens Eppner"
        ],
        "affiliation": "NVIDIA Research (combined pipeline via fetchbench-protocol v2.0.0)",
        "paper_url": "https://doi.org/10.1109/ICRA57385.2026.11696426",
        "repo_url": "https://github.com/NVlabs/GraspGen",
        "commit_sha": "2dd8852e1be60f5f9d277fafcc621835cdf59110",
        "source_ref": "refs/heads/main",
        "date": "2026-12-13",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7F72 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 394.51488900000004,
          "ik_med_ms": 0.0,
          "plan_med_ms": 912.4694345,
          "total_wall_med_ms": 1278.9221555
        },
        "notes": "Reference MuJoCo 4.1.0 (35 N) Track C combined pipeline: GraspGen (examples/graspgen_adapter.py) + 1,451-sphere curobo_v2_fast (examples/curobo_v2_fast_adapter.py)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 11,
          "pct": 22.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 4,
          "pct": 8.333333333333334,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 11,
            "pct": 21.153846153846153
          },
          "strict_cf_success": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "pure_approach_ok": {
            "count": 50,
            "pct": 96.15384615384616
          },
          "pure_retrieval_ok": {
            "count": 29,
            "pct": 55.76923076923077
          },
          "app_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "ret_gt_mesh_col": {
            "count": 20,
            "pct": 38.46153846153846
          },
          "official_zxe": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "grasp_contact_ok": {
            "count": 29,
            "pct": 55.76923076923077
          },
          "retract_contact_ok": {
            "count": 26,
            "pct": 50.0
          }
        },
        "failure_buckets": {
          "success": 4,
          "physical_grasp_slip": 14,
          "retrieval_plan_fail": 10,
          "retrieval_collision": 19,
          "approach_plan_fail": 2,
          "approach_collision": 3,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 4,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 2,
              "pct": 25.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 5,
              "pct": 22.727272727272727
            },
            "strict_cf": {
              "count": 1,
              "pct": 4.545454545454546
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 2,
              "pct": 11.11111111111111
            },
            "strict_cf": {
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 394.51488900000004,
          "ik_med_ms": 0.0,
          "plan_med_ms": 912.4694345,
          "total_wall_med_ms": 1278.9221555
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000314,
          "max_target_disp_m": 0.00552,
          "max_distractor_disp_m": 0.022393
        }
      },
      "phase_totals_ms": {
        "build": 20587.982934999996,
        "ik": 0.0,
        "plan": 53089.57907400001
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "curobo-v2-fast-1451-full-pc",
        "method_name": "curobo_v2_fast (1451-sph FR3)",
        "track": "motion_planning",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Balakumar Sundaralingam",
          "Siva Kumar Sastry Hari",
          "Adam Fishman",
          "Caelan Garrett",
          "Karl Van Wyk",
          "Valts Blukis",
          "Alexander Millane",
          "Helen Oleynikova",
          "Ankur Handa",
          "Fabio Ramos",
          "Nathan Ratliff",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research (1,451-sphere conservative FR3, fetchbench-protocol v2.0.0)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160765",
        "repo_url": "https://github.com/NVlabs/curobo",
        "commit_sha": "457b658dbb773bf0ea2215831a1946285563fd60",
        "source_ref": "refs/heads/curobov2_release",
        "date": "2026-12-13",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7F72 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 102.1271055,
          "ik_med_ms": 0.0,
          "plan_med_ms": 283.1825065,
          "total_wall_med_ms": 419.17382699999996
        },
        "notes": "Reference MuJoCo 4.1.0 (35 N) Track A baseline using curobo_v2_fast with SHA-256-locked 1,451-sphere conservative FR3 model (examples/curobo_v2_fast_adapter.py)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 21,
          "pct": 42.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 12,
          "pct": 25.0,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "strict_cf_success": {
            "count": 12,
            "pct": 23.076923076923077
          },
          "pure_approach_ok": {
            "count": 46,
            "pct": 88.46153846153847
          },
          "pure_retrieval_ok": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "app_gt_mesh_col": {
            "count": 5,
            "pct": 9.615384615384615
          },
          "ret_gt_mesh_col": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "official_zxe": {
            "count": 17,
            "pct": 32.69230769230769
          },
          "grasp_contact_ok": {
            "count": 37,
            "pct": 71.15384615384616
          },
          "retract_contact_ok": {
            "count": 36,
            "pct": 69.23076923076923
          }
        },
        "failure_buckets": {
          "success": 12,
          "physical_grasp_slip": 8,
          "retrieval_plan_fail": 11,
          "retrieval_collision": 10,
          "approach_plan_fail": 6,
          "approach_collision": 5,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 2,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 1,
              "pct": 25.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 4,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 3,
              "pct": 37.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 8,
              "pct": 36.36363636363637
            },
            "strict_cf": {
              "count": 6,
              "pct": 27.272727272727273
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 7,
              "pct": 38.888888888888886
            },
            "strict_cf": {
              "count": 2,
              "pct": 11.11111111111111
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 102.1271055,
          "ik_med_ms": 0.0,
          "plan_med_ms": 283.1825065,
          "total_wall_med_ms": 419.17382699999996
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000314,
          "max_target_disp_m": 0.00552,
          "max_distractor_disp_m": 0.022393
        }
      },
      "phase_totals_ms": {
        "build": 5122.635719,
        "ik": 0.0,
        "plan": 39855.033794999996
      },
      "audit": "log",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "curobo-v2-fast-1451-mesh",
        "method_name": "curobo_v2_fast (1451-sph FR3)",
        "track": "motion_planning",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Balakumar Sundaralingam",
          "Siva Kumar Sastry Hari",
          "Adam Fishman",
          "Caelan Garrett",
          "Karl Van Wyk",
          "Valts Blukis",
          "Alexander Millane",
          "Helen Oleynikova",
          "Ankur Handa",
          "Fabio Ramos",
          "Nathan Ratliff",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research (1,451-sphere conservative FR3, fetchbench-protocol v2.0.0)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160765",
        "repo_url": "https://github.com/NVlabs/curobo",
        "commit_sha": "457b658dbb773bf0ea2215831a1946285563fd60",
        "source_ref": "refs/heads/curobov2_release",
        "date": "2026-12-13",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7F72 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 155.4413705,
          "ik_med_ms": 0.0,
          "plan_med_ms": 319.60526649999997,
          "total_wall_med_ms": 481.250859
        },
        "notes": "Reference MuJoCo 4.1.0 (35 N) Track A baseline using curobo_v2_fast with SHA-256-locked 1,451-sphere conservative FR3 model (examples/curobo_v2_fast_adapter.py)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 24,
          "pct": 48.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 19,
          "pct": 39.583333333333336,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "strict_cf_success": {
            "count": 20,
            "pct": 38.46153846153846
          },
          "pure_approach_ok": {
            "count": 46,
            "pct": 88.46153846153847
          },
          "pure_retrieval_ok": {
            "count": 28,
            "pct": 53.84615384615385
          },
          "app_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "ret_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "official_zxe": {
            "count": 23,
            "pct": 44.23076923076923
          },
          "grasp_contact_ok": {
            "count": 42,
            "pct": 80.76923076923077
          },
          "retract_contact_ok": {
            "count": 41,
            "pct": 78.84615384615384
          }
        },
        "failure_buckets": {
          "success": 20,
          "physical_grasp_slip": 6,
          "retrieval_plan_fail": 13,
          "retrieval_collision": 7,
          "approach_plan_fail": 6,
          "approach_collision": 0,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 2,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 2,
              "pct": 50.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 6,
              "pct": 75.0
            },
            "strict_cf": {
              "count": 6,
              "pct": 75.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 11,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 8,
              "pct": 36.36363636363637
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 6,
              "pct": 33.333333333333336
            },
            "strict_cf": {
              "count": 4,
              "pct": 22.22222222222222
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 155.4413705,
          "ik_med_ms": 0.0,
          "plan_med_ms": 319.60526649999997,
          "total_wall_med_ms": 481.250859
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000314,
          "max_target_disp_m": 0.00552,
          "max_distractor_disp_m": 0.022393
        }
      },
      "phase_totals_ms": {
        "build": 7583.527213,
        "ik": 0.0,
        "plan": 44535.37136900001
      },
      "audit": "log",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "curobo-v2-fast-1451-partial-pc",
        "method_name": "curobo_v2_fast (1451-sph FR3)",
        "track": "motion_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Balakumar Sundaralingam",
          "Siva Kumar Sastry Hari",
          "Adam Fishman",
          "Caelan Garrett",
          "Karl Van Wyk",
          "Valts Blukis",
          "Alexander Millane",
          "Helen Oleynikova",
          "Ankur Handa",
          "Fabio Ramos",
          "Nathan Ratliff",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research (1,451-sphere conservative FR3, fetchbench-protocol v2.0.0)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160765",
        "repo_url": "https://github.com/NVlabs/curobo",
        "commit_sha": "457b658dbb773bf0ea2215831a1946285563fd60",
        "source_ref": "refs/heads/curobov2_release",
        "date": "2026-12-13",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7F72 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 364.048833,
          "ik_med_ms": 0.0,
          "plan_med_ms": 290.8575415,
          "total_wall_med_ms": 758.3063135
        },
        "notes": "Reference MuJoCo 4.1.0 (35 N) Track A baseline using curobo_v2_fast with SHA-256-locked 1,451-sphere conservative FR3 model (examples/curobo_v2_fast_adapter.py)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 24,
          "pct": 48.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 12,
          "pct": 25.0,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "strict_cf_success": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "pure_approach_ok": {
            "count": 48,
            "pct": 92.3076923076923
          },
          "pure_retrieval_ok": {
            "count": 34,
            "pct": 65.38461538461539
          },
          "app_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "ret_gt_mesh_col": {
            "count": 16,
            "pct": 30.76923076923077
          },
          "official_zxe": {
            "count": 24,
            "pct": 46.15384615384615
          },
          "grasp_contact_ok": {
            "count": 43,
            "pct": 82.6923076923077
          },
          "retract_contact_ok": {
            "count": 41,
            "pct": 78.84615384615384
          }
        },
        "failure_buckets": {
          "success": 14,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 10,
          "retrieval_collision": 18,
          "approach_plan_fail": 4,
          "approach_collision": 1,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 3,
              "pct": 75.0
            },
            "strict_cf": {
              "count": 2,
              "pct": 50.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 5,
              "pct": 62.5
            },
            "strict_cf": {
              "count": 3,
              "pct": 37.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 11,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 9,
              "pct": 40.90909090909091
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 6,
              "pct": 33.333333333333336
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 364.048833,
          "ik_med_ms": 0.0,
          "plan_med_ms": 290.8575415,
          "total_wall_med_ms": 758.3063135
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000314,
          "max_target_disp_m": 0.00552,
          "max_distractor_disp_m": 0.022393
        }
      },
      "phase_totals_ms": {
        "build": 20172.544327,
        "ik": 0.0,
        "plan": 38723.67215599999
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "curobo-v2-fast-61-full-pc",
        "method_name": "curobo_v2_fast (61-sph default)",
        "track": "motion_planning",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Balakumar Sundaralingam",
          "Siva Kumar Sastry Hari",
          "Adam Fishman",
          "Caelan Garrett",
          "Karl Van Wyk",
          "Valts Blukis",
          "Alexander Millane",
          "Helen Oleynikova",
          "Ankur Handa",
          "Fabio Ramos",
          "Nathan Ratliff",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research (61-sphere default FR3, fetchbench-protocol v2.0.0)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160765",
        "repo_url": "https://github.com/NVlabs/curobo",
        "commit_sha": "457b658dbb773bf0ea2215831a1946285563fd60",
        "source_ref": "refs/heads/curobov2_release",
        "date": "2026-12-13",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7F72 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 114.285016,
          "ik_med_ms": 0.0,
          "plan_med_ms": 238.54741049999998,
          "total_wall_med_ms": 397.9109615
        },
        "notes": "Reference MuJoCo 4.1.0 (35 N) Track A ablation using curobo_v2_fast with upstream default 61-sphere FR3 model."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 21,
          "pct": 42.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 12,
          "pct": 25.0,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 22,
            "pct": 42.30769230769231
          },
          "strict_cf_success": {
            "count": 13,
            "pct": 25.0
          },
          "pure_approach_ok": {
            "count": 50,
            "pct": 96.15384615384616
          },
          "pure_retrieval_ok": {
            "count": 26,
            "pct": 50.0
          },
          "app_gt_mesh_col": {
            "count": 11,
            "pct": 21.153846153846153
          },
          "ret_gt_mesh_col": {
            "count": 10,
            "pct": 19.23076923076923
          },
          "official_zxe": {
            "count": 20,
            "pct": 38.46153846153846
          },
          "grasp_contact_ok": {
            "count": 39,
            "pct": 75.0
          },
          "retract_contact_ok": {
            "count": 40,
            "pct": 76.92307692307692
          }
        },
        "failure_buckets": {
          "success": 13,
          "physical_grasp_slip": 9,
          "retrieval_plan_fail": 10,
          "retrieval_collision": 7,
          "approach_plan_fail": 2,
          "approach_collision": 11,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 2,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 2,
              "pct": 50.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 3,
              "pct": 37.5
            },
            "strict_cf": {
              "count": 3,
              "pct": 37.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 10,
              "pct": 45.45454545454545
            },
            "strict_cf": {
              "count": 7,
              "pct": 31.818181818181817
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 7,
              "pct": 38.888888888888886
            },
            "strict_cf": {
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 114.285016,
          "ik_med_ms": 0.0,
          "plan_med_ms": 238.54741049999998,
          "total_wall_med_ms": 397.9109615
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000314,
          "max_target_disp_m": 0.00552,
          "max_distractor_disp_m": 0.022393
        }
      },
      "phase_totals_ms": {
        "build": 5335.300652000001,
        "ik": 0.0,
        "plan": 18597.801602
      },
      "audit": "log",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "curobo-v2-fast-61-mesh",
        "method_name": "curobo_v2_fast (61-sph default)",
        "track": "motion_planning",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Balakumar Sundaralingam",
          "Siva Kumar Sastry Hari",
          "Adam Fishman",
          "Caelan Garrett",
          "Karl Van Wyk",
          "Valts Blukis",
          "Alexander Millane",
          "Helen Oleynikova",
          "Ankur Handa",
          "Fabio Ramos",
          "Nathan Ratliff",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research (61-sphere default FR3, fetchbench-protocol v2.0.0)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160765",
        "repo_url": "https://github.com/NVlabs/curobo",
        "commit_sha": "457b658dbb773bf0ea2215831a1946285563fd60",
        "source_ref": "refs/heads/curobov2_release",
        "date": "2026-12-13",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7F72 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 161.335092,
          "ik_med_ms": 0.0,
          "plan_med_ms": 406.763238,
          "total_wall_med_ms": 558.1444160000001
        },
        "notes": "Reference MuJoCo 4.1.0 (35 N) Track A ablation using curobo_v2_fast with upstream default 61-sphere FR3 model."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 22,
          "pct": 44.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 15,
          "pct": 31.25,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 23,
            "pct": 44.23076923076923
          },
          "strict_cf_success": {
            "count": 16,
            "pct": 30.76923076923077
          },
          "pure_approach_ok": {
            "count": 50,
            "pct": 96.15384615384616
          },
          "pure_retrieval_ok": {
            "count": 24,
            "pct": 46.15384615384615
          },
          "app_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "ret_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "official_zxe": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "grasp_contact_ok": {
            "count": 43,
            "pct": 82.6923076923077
          },
          "retract_contact_ok": {
            "count": 43,
            "pct": 82.6923076923077
          }
        },
        "failure_buckets": {
          "success": 16,
          "physical_grasp_slip": 8,
          "retrieval_plan_fail": 17,
          "retrieval_collision": 4,
          "approach_plan_fail": 2,
          "approach_collision": 5,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 2,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 2,
              "pct": 50.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 4,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 4,
              "pct": 50.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 11,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 9,
              "pct": 40.90909090909091
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 6,
              "pct": 33.333333333333336
            },
            "strict_cf": {
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 161.335092,
          "ik_med_ms": 0.0,
          "plan_med_ms": 406.763238,
          "total_wall_med_ms": 558.1444160000001
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000314,
          "max_target_disp_m": 0.00552,
          "max_distractor_disp_m": 0.022393
        }
      },
      "phase_totals_ms": {
        "build": 8420.454064000001,
        "ik": 0.0,
        "plan": 20699.364047000006
      },
      "audit": "log",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "curobo-v2-fast-61-partial-pc",
        "method_name": "curobo_v2_fast (61-sph default)",
        "track": "motion_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Balakumar Sundaralingam",
          "Siva Kumar Sastry Hari",
          "Adam Fishman",
          "Caelan Garrett",
          "Karl Van Wyk",
          "Valts Blukis",
          "Alexander Millane",
          "Helen Oleynikova",
          "Ankur Handa",
          "Fabio Ramos",
          "Nathan Ratliff",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research (61-sphere default FR3, fetchbench-protocol v2.0.0)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160765",
        "repo_url": "https://github.com/NVlabs/curobo",
        "commit_sha": "457b658dbb773bf0ea2215831a1946285563fd60",
        "source_ref": "refs/heads/curobov2_release",
        "date": "2026-12-13",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7F72 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 413.980068,
          "ik_med_ms": 0.0,
          "plan_med_ms": 289.948983,
          "total_wall_med_ms": 709.484487
        },
        "notes": "Reference MuJoCo 4.1.0 (35 N) Track A ablation using curobo_v2_fast with upstream default 61-sphere FR3 model."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 19,
          "pct": 38.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 10,
          "pct": 20.833333333333332,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 19,
            "pct": 36.53846153846154
          },
          "strict_cf_success": {
            "count": 12,
            "pct": 23.076923076923077
          },
          "pure_approach_ok": {
            "count": 50,
            "pct": 96.15384615384616
          },
          "pure_retrieval_ok": {
            "count": 39,
            "pct": 75.0
          },
          "app_gt_mesh_col": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "ret_gt_mesh_col": {
            "count": 26,
            "pct": 50.0
          },
          "official_zxe": {
            "count": 19,
            "pct": 36.53846153846154
          },
          "grasp_contact_ok": {
            "count": 42,
            "pct": 80.76923076923077
          },
          "retract_contact_ok": {
            "count": 41,
            "pct": 78.84615384615384
          }
        },
        "failure_buckets": {
          "success": 12,
          "physical_grasp_slip": 4,
          "retrieval_plan_fail": 7,
          "retrieval_collision": 19,
          "approach_plan_fail": 2,
          "approach_collision": 8,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 2,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 1,
              "pct": 25.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 4,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 2,
              "pct": 25.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 9,
              "pct": 40.90909090909091
            },
            "strict_cf": {
              "count": 8,
              "pct": 36.36363636363637
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 4,
              "pct": 22.22222222222222
            },
            "strict_cf": {
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 413.980068,
          "ik_med_ms": 0.0,
          "plan_med_ms": 289.948983,
          "total_wall_med_ms": 709.484487
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000314,
          "max_target_disp_m": 0.00552,
          "max_distractor_disp_m": 0.022393
        }
      },
      "phase_totals_ms": {
        "build": 22275.657189,
        "ik": 0.0,
        "plan": 19887.804808000008
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "ompl-rrtconnect-full-pc",
        "method_name": "OMPL RRT-Connect",
        "track": "motion_planning",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Ioan A. Sucan",
          "Mark Moll",
          "Lydia E. Kavraki"
        ],
        "affiliation": "Rice University / FetchBench Reference (evaluated via fetchbench-protocol v2.0.0)",
        "paper_url": "https://doi.org/10.1109/MRA.2012.2205651",
        "repo_url": "https://github.com/ompl/ompl",
        "commit_sha": "9bf017da5118f570c5ae8260b61667d403d33021",
        "source_ref": "refs/heads/main",
        "date": "2026-12-13",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7F72 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 270.134155,
          "ik_med_ms": 16.278,
          "plan_med_ms": 3012.5862825000004,
          "total_wall_med_ms": 3145.743787
        },
        "notes": "Reference MuJoCo 4.1.0 (35 N) Track A baseline using C++ OMPL RRT-Connect + FCL/5mm voxel (planners/ompl_rrtconnect.py)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 16,
          "pct": 32.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 9,
          "pct": 18.75,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 17,
            "pct": 32.69230769230769
          },
          "strict_cf_success": {
            "count": 10,
            "pct": 19.23076923076923
          },
          "pure_approach_ok": {
            "count": 45,
            "pct": 86.53846153846153
          },
          "pure_retrieval_ok": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "app_gt_mesh_col": {
            "count": 11,
            "pct": 21.153846153846153
          },
          "ret_gt_mesh_col": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "official_zxe": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "grasp_contact_ok": {
            "count": 33,
            "pct": 63.46153846153846
          },
          "retract_contact_ok": {
            "count": 32,
            "pct": 61.53846153846154
          }
        },
        "failure_buckets": {
          "success": 10,
          "physical_grasp_slip": 8,
          "retrieval_plan_fail": 10,
          "retrieval_collision": 6,
          "approach_plan_fail": 7,
          "approach_collision": 11,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 2,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 2,
              "pct": 50.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 4,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 3,
              "pct": 37.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 6,
              "pct": 27.272727272727273
            },
            "strict_cf": {
              "count": 4,
              "pct": 18.181818181818183
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 5,
              "pct": 27.77777777777778
            },
            "strict_cf": {
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 270.134155,
          "ik_med_ms": 16.278,
          "plan_med_ms": 3012.5862825000004,
          "total_wall_med_ms": 3145.743787
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000314,
          "max_target_disp_m": 0.00552,
          "max_distractor_disp_m": 0.022393
        }
      },
      "phase_totals_ms": {
        "build": 15121.638574999997,
        "ik": 950.3690000000001,
        "plan": 359022.1487450001
      },
      "audit": "log",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "ompl-rrtconnect-mesh",
        "method_name": "OMPL RRT-Connect",
        "track": "motion_planning",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Ioan A. Sucan",
          "Mark Moll",
          "Lydia E. Kavraki"
        ],
        "affiliation": "Rice University / FetchBench Reference (evaluated via fetchbench-protocol v2.0.0)",
        "paper_url": "https://doi.org/10.1109/MRA.2012.2205651",
        "repo_url": "https://github.com/ompl/ompl",
        "commit_sha": "9bf017da5118f570c5ae8260b61667d403d33021",
        "source_ref": "refs/heads/main",
        "date": "2026-12-13",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7F72 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 553.5469435,
          "ik_med_ms": 14.6415,
          "plan_med_ms": 268.684124,
          "total_wall_med_ms": 1028.6271775
        },
        "notes": "Reference MuJoCo 4.1.0 (35 N) Track A baseline using C++ OMPL RRT-Connect + FCL/5mm voxel (planners/ompl_rrtconnect.py)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 26,
          "pct": 52.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 20,
          "pct": 41.666666666666664,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 27,
            "pct": 51.92307692307692
          },
          "strict_cf_success": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "pure_approach_ok": {
            "count": 49,
            "pct": 94.23076923076923
          },
          "pure_retrieval_ok": {
            "count": 37,
            "pct": 71.15384615384616
          },
          "app_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "ret_gt_mesh_col": {
            "count": 5,
            "pct": 9.615384615384615
          },
          "official_zxe": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "grasp_contact_ok": {
            "count": 39,
            "pct": 75.0
          },
          "retract_contact_ok": {
            "count": 39,
            "pct": 75.0
          }
        },
        "failure_buckets": {
          "success": 21,
          "physical_grasp_slip": 11,
          "retrieval_plan_fail": 9,
          "retrieval_collision": 7,
          "approach_plan_fail": 3,
          "approach_collision": 1,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 2,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 2,
              "pct": 50.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 5,
              "pct": 62.5
            },
            "strict_cf": {
              "count": 5,
              "pct": 62.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 11,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 9,
              "pct": 40.90909090909091
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 9,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 5,
              "pct": 27.77777777777778
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 553.5469435,
          "ik_med_ms": 14.6415,
          "plan_med_ms": 268.684124,
          "total_wall_med_ms": 1028.6271775
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000314,
          "max_target_disp_m": 0.00552,
          "max_distractor_disp_m": 0.022393
        }
      },
      "phase_totals_ms": {
        "build": 33282.116165,
        "ik": 963.5519999999999,
        "plan": 87922.144489
      },
      "audit": "log",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "ompl-rrtconnect-partial-pc",
        "method_name": "OMPL RRT-Connect",
        "track": "motion_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Ioan A. Sucan",
          "Mark Moll",
          "Lydia E. Kavraki"
        ],
        "affiliation": "Rice University / FetchBench Reference (evaluated via fetchbench-protocol v2.0.0)",
        "paper_url": "https://doi.org/10.1109/MRA.2012.2205651",
        "repo_url": "https://github.com/ompl/ompl",
        "commit_sha": "9bf017da5118f570c5ae8260b61667d403d33021",
        "source_ref": "refs/heads/main",
        "date": "2026-12-13",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7F72 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 3176.0899069999996,
          "ik_med_ms": 17.4065,
          "plan_med_ms": 746.4751205,
          "total_wall_med_ms": 5953.5331245
        },
        "notes": "Reference MuJoCo 4.1.0 (35 N) Track A baseline using C++ OMPL RRT-Connect + FCL/5mm voxel (planners/ompl_rrtconnect.py)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 19,
          "pct": 38.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 8,
          "pct": 16.666666666666668,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 20,
            "pct": 38.46153846153846
          },
          "strict_cf_success": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "pure_approach_ok": {
            "count": 47,
            "pct": 90.38461538461539
          },
          "pure_retrieval_ok": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "app_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "ret_gt_mesh_col": {
            "count": 18,
            "pct": 34.61538461538461
          },
          "official_zxe": {
            "count": 19,
            "pct": 36.53846153846154
          },
          "grasp_contact_ok": {
            "count": 37,
            "pct": 71.15384615384616
          },
          "retract_contact_ok": {
            "count": 36,
            "pct": 69.23076923076923
          }
        },
        "failure_buckets": {
          "success": 9,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 12,
          "retrieval_collision": 17,
          "approach_plan_fail": 5,
          "approach_collision": 4,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 3,
              "pct": 75.0
            },
            "strict_cf": {
              "count": 2,
              "pct": 50.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 5,
              "pct": 62.5
            },
            "strict_cf": {
              "count": 1,
              "pct": 12.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 7,
              "pct": 31.818181818181817
            },
            "strict_cf": {
              "count": 5,
              "pct": 22.727272727272727
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 5,
              "pct": 27.77777777777778
            },
            "strict_cf": {
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 3176.0899069999996,
          "ik_med_ms": 17.4065,
          "plan_med_ms": 746.4751205,
          "total_wall_med_ms": 5953.5331245
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000314,
          "max_target_disp_m": 0.00552,
          "max_distractor_disp_m": 0.022393
        }
      },
      "phase_totals_ms": {
        "build": 199825.314478,
        "ik": 1245.241,
        "plan": 240936.96093799997
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "vamp-rrtc-full-pc",
        "method_name": "VAMP RRT-Connect",
        "track": "motion_planning",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Wil Thomason",
          "Zachary Kingston",
          "Lydia E. Kavraki"
        ],
        "affiliation": "Rice University (evaluated via fetchbench-protocol v2.0.0)",
        "paper_url": "https://doi.org/10.1109/ICRA57147.2024.10611190",
        "repo_url": "https://github.com/KavrakiLab/vamp",
        "commit_sha": "7a5052da0565ac17825af217ea82978ad46b28f6",
        "source_ref": "refs/heads/main",
        "date": "2026-12-13",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7F72 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 305.0370725,
          "ik_med_ms": 14.3385,
          "plan_med_ms": 134.1100615,
          "total_wall_med_ms": 459.0747105
        },
        "notes": "Reference MuJoCo 4.1.0 (35 N) Track A baseline using SIMD-vectorized KavrakiLab VAMP RRT-Connect (examples/vamp_adapter.py)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 17,
          "pct": 34.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 11,
          "pct": 22.916666666666668,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 18,
            "pct": 34.61538461538461
          },
          "strict_cf_success": {
            "count": 11,
            "pct": 21.153846153846153
          },
          "pure_approach_ok": {
            "count": 49,
            "pct": 94.23076923076923
          },
          "pure_retrieval_ok": {
            "count": 22,
            "pct": 42.30769230769231
          },
          "app_gt_mesh_col": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "ret_gt_mesh_col": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "official_zxe": {
            "count": 16,
            "pct": 30.76923076923077
          },
          "grasp_contact_ok": {
            "count": 34,
            "pct": 65.38461538461539
          },
          "retract_contact_ok": {
            "count": 35,
            "pct": 67.3076923076923
          }
        },
        "failure_buckets": {
          "success": 11,
          "physical_grasp_slip": 9,
          "retrieval_plan_fail": 14,
          "retrieval_collision": 6,
          "approach_plan_fail": 3,
          "approach_collision": 9,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 2,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 2,
              "pct": 50.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 4,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 4,
              "pct": 50.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 4,
              "pct": 18.181818181818183
            },
            "strict_cf": {
              "count": 2,
              "pct": 9.090909090909092
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 8,
              "pct": 44.44444444444444
            },
            "strict_cf": {
              "count": 3,
              "pct": 16.666666666666668
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 305.0370725,
          "ik_med_ms": 14.3385,
          "plan_med_ms": 134.1100615,
          "total_wall_med_ms": 459.0747105
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000314,
          "max_target_disp_m": 0.00552,
          "max_distractor_disp_m": 0.022393
        }
      },
      "phase_totals_ms": {
        "build": 16435.013384,
        "ik": 1072.862,
        "plan": 7483.244188999997
      },
      "audit": "log",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "vamp-rrtc-mesh",
        "method_name": "VAMP RRT-Connect",
        "track": "motion_planning",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Wil Thomason",
          "Zachary Kingston",
          "Lydia E. Kavraki"
        ],
        "affiliation": "Rice University (evaluated via fetchbench-protocol v2.0.0)",
        "paper_url": "https://doi.org/10.1109/ICRA57147.2024.10611190",
        "repo_url": "https://github.com/KavrakiLab/vamp",
        "commit_sha": "7a5052da0565ac17825af217ea82978ad46b28f6",
        "source_ref": "refs/heads/main",
        "date": "2026-12-13",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7F72 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 558.3900610000001,
          "ik_med_ms": 18.5625,
          "plan_med_ms": 237.03274900000002,
          "total_wall_med_ms": 847.446249
        },
        "notes": "Reference MuJoCo 4.1.0 (35 N) Track A baseline using SIMD-vectorized KavrakiLab VAMP RRT-Connect (examples/vamp_adapter.py)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 20,
          "pct": 40.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 16,
          "pct": 33.333333333333336,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "strict_cf_success": {
            "count": 17,
            "pct": 32.69230769230769
          },
          "pure_approach_ok": {
            "count": 47,
            "pct": 90.38461538461539
          },
          "pure_retrieval_ok": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "app_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "ret_gt_mesh_col": {
            "count": 2,
            "pct": 3.8461538461538463
          },
          "official_zxe": {
            "count": 20,
            "pct": 38.46153846153846
          },
          "grasp_contact_ok": {
            "count": 40,
            "pct": 76.92307692307692
          },
          "retract_contact_ok": {
            "count": 40,
            "pct": 76.92307692307692
          }
        },
        "failure_buckets": {
          "success": 17,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 18,
          "retrieval_collision": 3,
          "approach_plan_fail": 5,
          "approach_collision": 4,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 2,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 2,
              "pct": 50.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 5,
              "pct": 62.5
            },
            "strict_cf": {
              "count": 5,
              "pct": 62.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 7,
              "pct": 31.818181818181817
            },
            "strict_cf": {
              "count": 6,
              "pct": 27.272727272727273
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 7,
              "pct": 38.888888888888886
            },
            "strict_cf": {
              "count": 4,
              "pct": 22.22222222222222
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 558.3900610000001,
          "ik_med_ms": 18.5625,
          "plan_med_ms": 237.03274900000002,
          "total_wall_med_ms": 847.446249
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000314,
          "max_target_disp_m": 0.00552,
          "max_distractor_disp_m": 0.022393
        }
      },
      "phase_totals_ms": {
        "build": 29557.99001199999,
        "ik": 1870.2509999999997,
        "plan": 13341.386488000002
      },
      "audit": "log",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "vamp-rrtc-partial-pc",
        "method_name": "VAMP RRT-Connect",
        "track": "motion_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Wil Thomason",
          "Zachary Kingston",
          "Lydia E. Kavraki"
        ],
        "affiliation": "Rice University (evaluated via fetchbench-protocol v2.0.0)",
        "paper_url": "https://doi.org/10.1109/ICRA57147.2024.10611190",
        "repo_url": "https://github.com/KavrakiLab/vamp",
        "commit_sha": "7a5052da0565ac17825af217ea82978ad46b28f6",
        "source_ref": "refs/heads/main",
        "date": "2026-12-13",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7F72 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 477.342084,
          "ik_med_ms": 15.086500000000001,
          "plan_med_ms": 209.198577,
          "total_wall_med_ms": 684.6002565
        },
        "notes": "Reference MuJoCo 4.1.0 (35 N) Track A baseline using SIMD-vectorized KavrakiLab VAMP RRT-Connect (examples/vamp_adapter.py)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 23,
          "pct": 46.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 11,
          "pct": 22.916666666666668,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 24,
            "pct": 46.15384615384615
          },
          "strict_cf_success": {
            "count": 12,
            "pct": 23.076923076923077
          },
          "pure_approach_ok": {
            "count": 48,
            "pct": 92.3076923076923
          },
          "pure_retrieval_ok": {
            "count": 33,
            "pct": 63.46153846153846
          },
          "app_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "ret_gt_mesh_col": {
            "count": 18,
            "pct": 34.61538461538461
          },
          "official_zxe": {
            "count": 22,
            "pct": 42.30769230769231
          },
          "grasp_contact_ok": {
            "count": 43,
            "pct": 82.6923076923077
          },
          "retract_contact_ok": {
            "count": 41,
            "pct": 78.84615384615384
          }
        },
        "failure_buckets": {
          "success": 12,
          "physical_grasp_slip": 4,
          "retrieval_plan_fail": 12,
          "retrieval_collision": 17,
          "approach_plan_fail": 4,
          "approach_collision": 3,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 2,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 2,
              "pct": 50.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 5,
              "pct": 62.5
            },
            "strict_cf": {
              "count": 2,
              "pct": 25.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 12,
              "pct": 54.54545454545455
            },
            "strict_cf": {
              "count": 8,
              "pct": 36.36363636363637
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 5,
              "pct": 27.77777777777778
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 477.342084,
          "ik_med_ms": 15.086500000000001,
          "plan_med_ms": 209.198577,
          "total_wall_med_ms": 684.6002565
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000314,
          "max_target_disp_m": 0.00552,
          "max_distractor_disp_m": 0.022393
        }
      },
      "phase_totals_ms": {
        "build": 25301.756504000004,
        "ik": 1647.4639999999995,
        "plan": 10481.947026
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    }
  ]
};
