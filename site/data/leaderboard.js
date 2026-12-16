window.FETCHBENCH_LOCAL_DATA = {
  "protocol_version": "2.0",
  "protocol_repo": "https://github.com/IRMVLab/fetchbench-protocol",
  "protocol_tag": "v2.1.0",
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
        "submission_id": "fast-rua-4b-native-rgbd",
        "method_name": "Fast-RUA-4B-SFT (Native IK)",
        "track": "agentic_rua",
        "mode": "closed-loop-rgbd",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Yanjiang Guo",
          "Haodong Yan",
          "Zhide Zhong",
          "Tun Ban",
          "Xiang Ji",
          "Chenxin Liu",
          "Yichen Liu",
          "Qingzhou Lu",
          "Yibo Ma",
          "Chengming Shi",
          "Qingyuan Yang",
          "Puzhen Yuan",
          "Shunkai Zhou",
          "Xiang Zhu",
          "Haoang Li",
          "Jianyu Chen"
        ],
        "affiliation": "Robotera / Tsinghua University (Fast-RUA 4B-SFT, native Cartesian DLS-IK)",
        "paper_url": "https://arxiv.org/abs/2612.06021",
        "repo_url": "https://github.com/roboterax/Fast-RUA",
        "commit_sha": "2f4056a5d9bb1f208b6ac9e33d5209bb525ca67f",
        "source_ref": "refs/heads/main",
        "date": "2026-12-16",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": 120,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7532 32-Core Processor",
          "num_threads": 64,
          "ram_gb": 503.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 24211.2,
          "total_wall_med_ms": 24211.2
        },
        "notes": "Fast-RUA-4B-SFT (Qwen3.5-4B) multi-turn Python RGB-D agent with native Cartesian DLS-IK robot.goto (zero GT leak); v2.1.0 24-piece CoACD exact-mesh audit (52/52 60 Hz trajectories archived)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 5,
          "pct": 10.0,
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
            "count": 5,
            "pct": 9.615384615384615
          },
          "strict_cf_success": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "pure_approach_ok": {
            "count": 39,
            "pct": 75.0
          },
          "pure_retrieval_ok": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "app_gt_mesh_col": {
            "count": 27,
            "pct": 51.92307692307692
          },
          "ret_gt_mesh_col": {
            "count": 2,
            "pct": 3.8461538461538463
          },
          "official_zxe": {
            "count": 5,
            "pct": 9.615384615384615
          },
          "grasp_contact_ok": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "retract_contact_ok": {
            "count": 5,
            "pct": 9.615384615384615
          }
        },
        "failure_buckets": {
          "success": 4,
          "physical_grasp_slip": 7,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 1,
          "approach_plan_fail": 13,
          "approach_collision": 27,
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
              "count": 0,
              "pct": 0.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 2,
              "pct": 25.0
            },
            "strict_cf": {
              "count": 2,
              "pct": 25.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 2,
              "pct": 11.11111111111111
            },
            "strict_cf": {
              "count": 2,
              "pct": 11.11111111111111
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 24211.2,
          "total_wall_med_ms": 24211.2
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
        "build": 0.0,
        "ik": 0.0,
        "plan": 1246992.9000000004
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "fast-rua-4b-vamp-rgbd",
        "method_name": "Fast-RUA-4B-SFT + VAMP",
        "track": "agentic_rua",
        "mode": "closed-loop-rgbd",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Yanjiang Guo",
          "Haodong Yan",
          "Zhide Zhong",
          "Tun Ban",
          "Xiang Ji",
          "Chenxin Liu",
          "Yichen Liu",
          "Qingzhou Lu",
          "Yibo Ma",
          "Chengming Shi",
          "Qingyuan Yang",
          "Puzhen Yuan",
          "Shunkai Zhou",
          "Xiang Zhu",
          "Haoang Li",
          "Jianyu Chen"
        ],
        "affiliation": "Robotera / Tsinghua University (Fast-RUA 4B-SFT + observed-depth VAMP RRT-Connect)",
        "paper_url": "https://arxiv.org/abs/2612.06021",
        "repo_url": "https://github.com/roboterax/Fast-RUA",
        "commit_sha": "2f4056a5d9bb1f208b6ac9e33d5209bb525ca67f",
        "source_ref": "refs/heads/main",
        "date": "2026-12-16",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": 120,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7532 32-Core Processor",
          "num_threads": 64,
          "ram_gb": 503.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 24996.9,
          "total_wall_med_ms": 24996.9
        },
        "notes": "Fast-RUA-4B-SFT (Qwen3.5-4B) multi-turn Python RGB-D agent with observed-depth VAMP RRT-Connect tool (zero GT leak); v2.1.0 24-piece CoACD exact-mesh audit (52/52 60 Hz trajectories archived)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 9,
          "pct": 18.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 7,
          "pct": 14.583333333333334,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "strict_cf_success": {
            "count": 8,
            "pct": 15.384615384615385
          },
          "pure_approach_ok": {
            "count": 40,
            "pct": 76.92307692307692
          },
          "pure_retrieval_ok": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "app_gt_mesh_col": {
            "count": 27,
            "pct": 51.92307692307692
          },
          "ret_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "official_zxe": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "grasp_contact_ok": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "retract_contact_ok": {
            "count": 9,
            "pct": 17.307692307692307
          }
        },
        "failure_buckets": {
          "success": 8,
          "physical_grasp_slip": 3,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 2,
          "approach_plan_fail": 12,
          "approach_collision": 27,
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
              "count": 4,
              "pct": 50.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 2,
              "pct": 9.090909090909092
            },
            "strict_cf": {
              "count": 2,
              "pct": 9.090909090909092
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 1,
              "pct": 5.555555555555555
            },
            "strict_cf": {
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 24996.9,
          "total_wall_med_ms": 24996.9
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
        "build": 0.0,
        "ik": 0.0,
        "plan": 1265290.2999999996
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "fast-rua-9b-native-rgbd",
        "method_name": "Fast-RUA-9B-SFT (Native IK)",
        "track": "agentic_rua",
        "mode": "closed-loop-rgbd",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Yanjiang Guo",
          "Haodong Yan",
          "Zhide Zhong",
          "Tun Ban",
          "Xiang Ji",
          "Chenxin Liu",
          "Yichen Liu",
          "Qingzhou Lu",
          "Yibo Ma",
          "Chengming Shi",
          "Qingyuan Yang",
          "Puzhen Yuan",
          "Shunkai Zhou",
          "Xiang Zhu",
          "Haoang Li",
          "Jianyu Chen"
        ],
        "affiliation": "Robotera / Tsinghua University (Fast-RUA 9B-SFT, native Cartesian DLS-IK)",
        "paper_url": "https://arxiv.org/abs/2612.06021",
        "repo_url": "https://github.com/roboterax/Fast-RUA",
        "commit_sha": "2f4056a5d9bb1f208b6ac9e33d5209bb525ca67f",
        "source_ref": "refs/heads/main",
        "date": "2026-12-16",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": 120,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7532 32-Core Processor",
          "num_threads": 64,
          "ram_gb": 503.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 23678.699999999997,
          "total_wall_med_ms": 23678.699999999997
        },
        "notes": "Fast-RUA-9B-SFT (Qwen3.5-9B) multi-turn Python RGB-D agent with native Cartesian DLS-IK robot.goto (zero GT leak); v2.1.0 24-piece CoACD exact-mesh audit (52/52 60 Hz trajectories archived)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 7,
          "pct": 14.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 6,
          "pct": 12.5,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "strict_cf_success": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "pure_approach_ok": {
            "count": 36,
            "pct": 69.23076923076923
          },
          "pure_retrieval_ok": {
            "count": 13,
            "pct": 25.0
          },
          "app_gt_mesh_col": {
            "count": 24,
            "pct": 46.15384615384615
          },
          "ret_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "official_zxe": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "grasp_contact_ok": {
            "count": 13,
            "pct": 25.0
          },
          "retract_contact_ok": {
            "count": 7,
            "pct": 13.461538461538462
          }
        },
        "failure_buckets": {
          "success": 6,
          "physical_grasp_slip": 2,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 4,
          "approach_plan_fail": 16,
          "approach_collision": 24,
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
              "count": 2,
              "pct": 25.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 2,
              "pct": 11.11111111111111
            },
            "strict_cf": {
              "count": 2,
              "pct": 11.11111111111111
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 23678.699999999997,
          "total_wall_med_ms": 23678.699999999997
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
        "build": 0.0,
        "ik": 0.0,
        "plan": 1228492.8999999994
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "fast-rua-9b-vamp-rgbd",
        "method_name": "Fast-RUA-9B-SFT + VAMP",
        "track": "agentic_rua",
        "mode": "closed-loop-rgbd",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Yanjiang Guo",
          "Haodong Yan",
          "Zhide Zhong",
          "Tun Ban",
          "Xiang Ji",
          "Chenxin Liu",
          "Yichen Liu",
          "Qingzhou Lu",
          "Yibo Ma",
          "Chengming Shi",
          "Qingyuan Yang",
          "Puzhen Yuan",
          "Shunkai Zhou",
          "Xiang Zhu",
          "Haoang Li",
          "Jianyu Chen"
        ],
        "affiliation": "Robotera / Tsinghua University (Fast-RUA 9B-SFT + observed-depth VAMP RRT-Connect)",
        "paper_url": "https://arxiv.org/abs/2612.06021",
        "repo_url": "https://github.com/roboterax/Fast-RUA",
        "commit_sha": "2f4056a5d9bb1f208b6ac9e33d5209bb525ca67f",
        "source_ref": "refs/heads/main",
        "date": "2026-12-16",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": 120,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7532 32-Core Processor",
          "num_threads": 64,
          "ram_gb": 503.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 23772.45,
          "total_wall_med_ms": 23772.45
        },
        "notes": "Fast-RUA-9B-SFT (Qwen3.5-9B) multi-turn Python RGB-D agent with observed-depth VAMP RRT-Connect tool (zero GT leak); v2.1.0 24-piece CoACD exact-mesh audit (52/52 60 Hz trajectories archived)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 8,
          "pct": 16.0,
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
            "count": 8,
            "pct": 15.384615384615385
          },
          "strict_cf_success": {
            "count": 8,
            "pct": 15.384615384615385
          },
          "pure_approach_ok": {
            "count": 36,
            "pct": 69.23076923076923
          },
          "pure_retrieval_ok": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "app_gt_mesh_col": {
            "count": 22,
            "pct": 42.30769230769231
          },
          "ret_gt_mesh_col": {
            "count": 2,
            "pct": 3.8461538461538463
          },
          "official_zxe": {
            "count": 8,
            "pct": 15.384615384615385
          },
          "grasp_contact_ok": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "retract_contact_ok": {
            "count": 8,
            "pct": 15.384615384615385
          }
        },
        "failure_buckets": {
          "success": 8,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 1,
          "approach_plan_fail": 16,
          "approach_collision": 22,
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
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 3,
              "pct": 16.666666666666668
            },
            "strict_cf": {
              "count": 3,
              "pct": 16.666666666666668
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 23772.45,
          "total_wall_med_ms": 23772.45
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
        "build": 0.0,
        "ik": 0.0,
        "plan": 1238430.9999999998
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "pi0-fast-droid-rgb",
        "method_name": "\u03c00-FAST-DROID (Zero-Shot)",
        "track": "closed_loop_vla",
        "mode": "closed-loop-rgb",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Karl Pertsch",
          "Kyle Stachowicz",
          "Brian Ichter",
          "Danny Driess",
          "Suraj Nair",
          "Quan Ho Vuong",
          "Oier Mees",
          "Chelsea Finn",
          "Sergey Levine"
        ],
        "affiliation": "Physical Intelligence / UC Berkeley / Stanford (RSS 2025, openpi zero-shot dual-RGB)",
        "paper_url": "https://doi.org/10.15607/RSS.2025.XXI.012",
        "repo_url": "https://github.com/Physical-Intelligence/openpi",
        "commit_sha": "215abfb217dbac7d5f1273282331b9b1866c0479",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": 120,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 5716.4349999999995,
          "plan_med_ms": 14034.54,
          "total_wall_med_ms": 19297.345
        },
        "notes": "Zero-shot \u03c00-FAST-DROID (openpi) on MuJoCo 16:9 dual-RGB (unobstructed 3/4 exterior + calibrated wrist), verbatim 15 Hz DROID Polymetis velocity control (gain 0.20), closed-loop exact-mesh audit."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 0,
            "pct": 0.0
          },
          "strict_cf_success": {
            "count": 0,
            "pct": 0.0
          },
          "pure_approach_ok": {
            "count": 30,
            "pct": 57.69230769230769
          },
          "pure_retrieval_ok": {
            "count": 0,
            "pct": 0.0
          },
          "app_gt_mesh_col": {
            "count": 30,
            "pct": 57.69230769230769
          },
          "ret_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "official_zxe": {
            "count": 0,
            "pct": 0.0
          },
          "grasp_contact_ok": {
            "count": 0,
            "pct": 0.0
          },
          "retract_contact_ok": {
            "count": 0,
            "pct": 0.0
          }
        },
        "failure_buckets": {
          "success": 0,
          "physical_grasp_slip": 0,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 0,
          "approach_plan_fail": 22,
          "approach_collision": 30,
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
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 5716.4349999999995,
          "plan_med_ms": 14034.54,
          "total_wall_med_ms": 19297.345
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
        "build": 0.0,
        "ik": 307370.97,
        "plan": 728044.2799999998
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "pi05-droid-rgb",
        "method_name": "\u03c00.5-DROID (Zero-Shot)",
        "track": "closed_loop_vla",
        "mode": "closed-loop-rgb",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Kevin Black",
          "Noah Brown",
          "Danny Driess",
          "Chelsea Finn",
          "Karol Hausman",
          "Sergey Levine"
        ],
        "affiliation": "Physical Intelligence (CoRL 2025, openpi zero-shot MuJoCo dual-RGB)",
        "paper_url": "https://proceedings.mlr.press/v305/black25a.html",
        "repo_url": "https://github.com/Physical-Intelligence/openpi",
        "commit_sha": "215abfb217dbac7d5f1273282331b9b1866c0479",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": 120,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 4524.945,
          "plan_med_ms": 4855.26,
          "total_wall_med_ms": 9204.46
        },
        "notes": "Zero-shot \u03c00.5-DROID (openpi) on MuJoCo 16:9 dual-RGB (unobstructed 3/4 exterior + calibrated wrist), verbatim 15 Hz DROID Polymetis velocity control (gain 0.20), closed-loop exact-mesh audit."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 0,
            "pct": 0.0
          },
          "strict_cf_success": {
            "count": 0,
            "pct": 0.0
          },
          "pure_approach_ok": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "pure_retrieval_ok": {
            "count": 0,
            "pct": 0.0
          },
          "app_gt_mesh_col": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "ret_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "official_zxe": {
            "count": 0,
            "pct": 0.0
          },
          "grasp_contact_ok": {
            "count": 0,
            "pct": 0.0
          },
          "retract_contact_ok": {
            "count": 0,
            "pct": 0.0
          }
        },
        "failure_buckets": {
          "success": 0,
          "physical_grasp_slip": 0,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 0,
          "approach_plan_fail": 21,
          "approach_collision": 31,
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
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 4524.945,
          "plan_med_ms": 4855.26,
          "total_wall_med_ms": 9204.46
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
        "build": 0.0,
        "ik": 270567.19,
        "plan": 252527.48
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "pi05-libero-rgb",
        "method_name": "\u03c00.5-LIBERO (Zero-Shot, Panda Hand)",
        "track": "closed_loop_vla",
        "mode": "closed-loop-rgb",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Kevin Black",
          "Noah Brown",
          "Danny Driess",
          "Chelsea Finn",
          "Karol Hausman",
          "Sergey Levine"
        ],
        "affiliation": "Physical Intelligence (CoRL 2025, openpi pi05_libero native Panda Hand MuJoCo dual-RGB)",
        "paper_url": "https://proceedings.mlr.press/v305/black25a.html",
        "repo_url": "https://github.com/Physical-Intelligence/openpi",
        "commit_sha": "215abfb217dbac7d5f1273282331b9b1866c0479",
        "source_ref": "refs/heads/main",
        "date": "2026-12-15",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": 120,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 75F3 32-Core Processor",
          "num_threads": 128,
          "ram_gb": 503.7
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 4157.645,
          "plan_med_ms": 6155.6,
          "total_wall_med_ms": 10306.445
        },
        "notes": "Zero-shot \u03c00.5-LIBERO (openpi, native 10.3 cm Panda Hand) on MuJoCo 4.1.0 dual-RGB (cam_droid_ext + calibrated robosuite wrist), verbatim 20 Hz OSC_POSE delta-EEF control (400 steps = 20 s), v2.1.0 CoACD closed-loop exact-mesh audit."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 0,
            "pct": 0.0
          },
          "strict_cf_success": {
            "count": 0,
            "pct": 0.0
          },
          "pure_approach_ok": {
            "count": 12,
            "pct": 23.076923076923077
          },
          "pure_retrieval_ok": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "app_gt_mesh_col": {
            "count": 11,
            "pct": 21.153846153846153
          },
          "ret_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "official_zxe": {
            "count": 0,
            "pct": 0.0
          },
          "grasp_contact_ok": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "retract_contact_ok": {
            "count": 0,
            "pct": 0.0
          }
        },
        "failure_buckets": {
          "success": 0,
          "physical_grasp_slip": 0,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 1,
          "approach_plan_fail": 40,
          "approach_collision": 11,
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
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 4157.645,
          "plan_med_ms": 6155.6,
          "total_wall_med_ms": 10306.445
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
        "build": 0.0,
        "ik": 234332.94999999992,
        "plan": 321170.4
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "deepseek-v41-flash-ff-off-e1",
        "method_name": "DeepSeek-V4.1-Flash (Freefall off, uncapped)",
        "track": "computer_use",
        "mode": "gui-basic",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_3.10.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "DeepSeek-AI",
          "Walid Boulanouar (Freefall 0.2.0)"
        ],
        "affiliation": "DeepSeek-AI \u00b7 Freefall 0.2.0 streaming planner (thinking disabled, uncapped)",
        "paper_url": "https://api-docs.deepseek.com/updates/",
        "repo_url": "https://github.com/walidboulanouar/freefall",
        "commit_sha": "3353e6265c6103ae8f437257df86f4077e17bda8",
        "source_ref": "refs/heads/main",
        "date": "2026-12-16",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": null,
        "hardware": {
          "gpu": "Cloud API",
          "cpu": "Intel(R) Core(TM) i9-14900KF",
          "num_threads": 32,
          "ram_gb": 62.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 9787.0,
          "total_wall_med_ms": 9787.0
        },
        "notes": "Uncapped research run (no wall cap): DeepSeek-V4.1-Flash-1214 via Freefall 0.2.0 streaming planner with thinking disabled on E1 gui-basic (51/52 early model_stop, 0/52 grasps/StrictCF). Offline rechecked across 675 states with 0 changed flags."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 0,
            "pct": 0.0
          },
          "strict_cf_success": {
            "count": 0,
            "pct": 0.0
          },
          "pure_approach_ok": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "pure_retrieval_ok": {
            "count": 0,
            "pct": 0.0
          },
          "app_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "ret_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "official_zxe": {
            "count": 0,
            "pct": 0.0
          },
          "grasp_contact_ok": {
            "count": 0,
            "pct": 0.0
          },
          "retract_contact_ok": {
            "count": 0,
            "pct": 0.0
          }
        },
        "failure_buckets": {
          "success": 0,
          "physical_grasp_slip": 2,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 0,
          "approach_plan_fail": 49,
          "approach_collision": 1,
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
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 9787.0,
          "total_wall_med_ms": 9787.0
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000277,
          "max_target_disp_m": 0.005378,
          "max_distractor_disp_m": 0.029847
        }
      },
      "phase_totals_ms": {
        "build": 0.0,
        "ik": 0.0,
        "plan": 725114.0
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "deepseek-v41-flash-ff-off-e2",
        "method_name": "DeepSeek-V4.1-Flash (Freefall off, uncapped)",
        "track": "computer_use",
        "mode": "gui-vamp",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_3.10.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "DeepSeek-AI",
          "Walid Boulanouar (Freefall 0.2.0)"
        ],
        "affiliation": "DeepSeek-AI \u00b7 Freefall 0.2.0 streaming planner + FR3 VAMP (thinking off, uncapped)",
        "paper_url": "https://api-docs.deepseek.com/updates/",
        "repo_url": "https://github.com/walidboulanouar/freefall",
        "commit_sha": "3353e6265c6103ae8f437257df86f4077e17bda8",
        "source_ref": "refs/heads/main",
        "date": "2026-12-16",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": null,
        "hardware": {
          "gpu": "Cloud API",
          "cpu": "Intel(R) Core(TM) i9-14900KF",
          "num_threads": 32,
          "ram_gb": 62.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 9999.0,
          "total_wall_med_ms": 9999.0
        },
        "notes": "Uncapped research run (no wall cap): DeepSeek-V4.1-Flash-1214 via Freefall 0.2.0 streaming planner with thinking disabled on E2 gui-vamp with FR3-patched VAMP (52/52 early model_stop, 0/52 grasps/StrictCF). Offline rechecked with 0 changed flags."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 0,
            "pct": 0.0
          },
          "strict_cf_success": {
            "count": 0,
            "pct": 0.0
          },
          "pure_approach_ok": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "pure_retrieval_ok": {
            "count": 0,
            "pct": 0.0
          },
          "app_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "ret_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "official_zxe": {
            "count": 0,
            "pct": 0.0
          },
          "grasp_contact_ok": {
            "count": 0,
            "pct": 0.0
          },
          "retract_contact_ok": {
            "count": 0,
            "pct": 0.0
          }
        },
        "failure_buckets": {
          "success": 0,
          "physical_grasp_slip": 1,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 0,
          "approach_plan_fail": 51,
          "approach_collision": 0,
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
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 9999.0,
          "total_wall_med_ms": 9999.0
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000277,
          "max_target_disp_m": 0.005378,
          "max_distractor_disp_m": 0.029847
        }
      },
      "phase_totals_ms": {
        "build": 0.0,
        "ik": 0.0,
        "plan": 668452.0
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "deepseek-v41-flash-low-e1",
        "method_name": "DeepSeek-V4.1-Flash (low, 300s)",
        "track": "computer_use",
        "mode": "gui-basic",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_3.10.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "DeepSeek-AI (evaluated via JSON vision API)"
        ],
        "affiliation": "DeepSeek-AI \u00b7 rolling alias deepseek-flash (1214, low reasoning, 300s cap)",
        "paper_url": "https://api-docs.deepseek.com/updates/",
        "repo_url": "https://github.com/IRMVLab/fetchbench-leaderboard",
        "commit_sha": "487b6993c511a6d0bd2517f04685b6a6b9110d75",
        "source_ref": "refs/heads/main",
        "date": "2026-12-16",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": 300,
        "hardware": {
          "gpu": "Cloud API",
          "cpu": "Intel(R) Core(TM) i9-14900KF",
          "num_threads": 32,
          "ram_gb": 62.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 288142.5,
          "total_wall_med_ms": 288142.5
        },
        "notes": "DeepSeek-V4.1-Flash-1214 (rolling alias deepseek-flash, low reasoning, 300s wall cap) via direct JSON Chat Completions API on E1 gui-basic. Offline rechecked across 74,887 states with 0 changed flags."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 0,
            "pct": 0.0
          },
          "strict_cf_success": {
            "count": 0,
            "pct": 0.0
          },
          "pure_approach_ok": {
            "count": 50,
            "pct": 96.15384615384616
          },
          "pure_retrieval_ok": {
            "count": 0,
            "pct": 0.0
          },
          "app_gt_mesh_col": {
            "count": 12,
            "pct": 23.076923076923077
          },
          "ret_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "official_zxe": {
            "count": 0,
            "pct": 0.0
          },
          "grasp_contact_ok": {
            "count": 0,
            "pct": 0.0
          },
          "retract_contact_ok": {
            "count": 0,
            "pct": 0.0
          }
        },
        "failure_buckets": {
          "success": 0,
          "physical_grasp_slip": 38,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 0,
          "approach_plan_fail": 2,
          "approach_collision": 12,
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
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 288142.5,
          "total_wall_med_ms": 288142.5
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000277,
          "max_target_disp_m": 0.005378,
          "max_distractor_disp_m": 0.029847
        }
      },
      "phase_totals_ms": {
        "build": 0.0,
        "ik": 0.0,
        "plan": 13253538.0
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "deepseek-v41-flash-low-e2",
        "method_name": "DeepSeek-V4.1-Flash (low, 300s)",
        "track": "computer_use",
        "mode": "gui-vamp",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_3.10.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "DeepSeek-AI (evaluated via JSON vision API)"
        ],
        "affiliation": "DeepSeek-AI \u00b7 rolling alias deepseek-flash + FR3-patched VAMP (low, 300s cap)",
        "paper_url": "https://api-docs.deepseek.com/updates/",
        "repo_url": "https://github.com/IRMVLab/fetchbench-leaderboard",
        "commit_sha": "487b6993c511a6d0bd2517f04685b6a6b9110d75",
        "source_ref": "refs/heads/main",
        "date": "2026-12-16",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": 300,
        "hardware": {
          "gpu": "Cloud API",
          "cpu": "Intel(R) Core(TM) i9-14900KF",
          "num_threads": 32,
          "ram_gb": 62.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 299627.0,
          "total_wall_med_ms": 299627.0
        },
        "notes": "DeepSeek-V4.1-Flash-1214 (rolling alias deepseek-flash, low reasoning, 300s wall cap) via direct JSON API on E2 gui-vamp with FR3-patched VAMP (13/52 grasps, 0/52 Fetch/StrictCF). Offline rechecked with 0 changed flags."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 0,
            "pct": 0.0
          },
          "strict_cf_success": {
            "count": 0,
            "pct": 0.0
          },
          "pure_approach_ok": {
            "count": 50,
            "pct": 96.15384615384616
          },
          "pure_retrieval_ok": {
            "count": 13,
            "pct": 25.0
          },
          "app_gt_mesh_col": {
            "count": 13,
            "pct": 25.0
          },
          "ret_gt_mesh_col": {
            "count": 10,
            "pct": 19.23076923076923
          },
          "official_zxe": {
            "count": 0,
            "pct": 0.0
          },
          "grasp_contact_ok": {
            "count": 13,
            "pct": 25.0
          },
          "retract_contact_ok": {
            "count": 2,
            "pct": 3.8461538461538463
          }
        },
        "failure_buckets": {
          "success": 0,
          "physical_grasp_slip": 27,
          "retrieval_plan_fail": 1,
          "retrieval_collision": 8,
          "approach_plan_fail": 2,
          "approach_collision": 14,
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
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 299627.0,
          "total_wall_med_ms": 299627.0
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000277,
          "max_target_disp_m": 0.005378,
          "max_distractor_disp_m": 0.029847
        }
      },
      "phase_totals_ms": {
        "build": 0.0,
        "ik": 0.0,
        "plan": 13598141.0
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "deepseek-v41-flash-max-e1",
        "method_name": "DeepSeek-V4.1-Flash (max, uncapped)",
        "track": "computer_use",
        "mode": "gui-basic",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_3.10.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "DeepSeek-AI (DSH CUA window harness)"
        ],
        "affiliation": "DeepSeek-AI \u00b7 deepseek-flash (1214, max reasoning, full history, uncapped)",
        "paper_url": "https://api-docs.deepseek.com/updates/",
        "repo_url": "https://github.com/deepseek-ai/deepseek-harness",
        "commit_sha": "5cbf6b8d614020bb10f4c1343b0f26c61a40767f",
        "source_ref": "refs/heads/master",
        "date": "2026-12-16",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": null,
        "hardware": {
          "gpu": "Cloud API",
          "cpu": "Intel(R) Core(TM) i9-14900KF",
          "num_threads": 32,
          "ram_gb": 62.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 740655.0,
          "total_wall_med_ms": 740655.0
        },
        "notes": "Uncapped research run (32 turns / 1,050 ticks, no wall cap): DeepSeek-V4.1-Flash-1214 via native CUA tool (max reasoning, full history) on E1 gui-basic (6/52 grasps, 1/52 dirty drawer fetch, 0/52 StrictCF). Offline rechecked across 95,266 states with 0 changed flags."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 1,
          "pct": 2.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "strict_cf_success": {
            "count": 0,
            "pct": 0.0
          },
          "pure_approach_ok": {
            "count": 52,
            "pct": 100.0
          },
          "pure_retrieval_ok": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "app_gt_mesh_col": {
            "count": 22,
            "pct": 42.30769230769231
          },
          "ret_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "official_zxe": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "grasp_contact_ok": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "retract_contact_ok": {
            "count": 5,
            "pct": 9.615384615384615
          }
        },
        "failure_buckets": {
          "success": 0,
          "physical_grasp_slip": 26,
          "retrieval_plan_fail": 2,
          "retrieval_collision": 2,
          "approach_plan_fail": 0,
          "approach_collision": 22,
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
              "count": 1,
              "pct": 12.5
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 740655.0,
          "total_wall_med_ms": 740655.0
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000277,
          "max_target_disp_m": 0.005378,
          "max_distractor_disp_m": 0.029847
        }
      },
      "phase_totals_ms": {
        "build": 0.0,
        "ik": 0.0,
        "plan": 38405029.0
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "deepseek-v41-flash-max-e2",
        "method_name": "DeepSeek-V4.1-Flash (max, uncapped)",
        "track": "computer_use",
        "mode": "gui-vamp",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_3.10.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "DeepSeek-AI (DSH CUA window harness)"
        ],
        "affiliation": "DeepSeek-AI \u00b7 deepseek-flash + FR3-patched VAMP (max, full history, uncapped)",
        "paper_url": "https://api-docs.deepseek.com/updates/",
        "repo_url": "https://github.com/deepseek-ai/deepseek-harness",
        "commit_sha": "5cbf6b8d614020bb10f4c1343b0f26c61a40767f",
        "source_ref": "refs/heads/master",
        "date": "2026-12-16",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": null,
        "hardware": {
          "gpu": "Cloud API",
          "cpu": "Intel(R) Core(TM) i9-14900KF",
          "num_threads": 32,
          "ram_gb": 62.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 912212.5,
          "total_wall_med_ms": 912212.5
        },
        "notes": "Uncapped research run (32 turns / 1,050 ticks, no wall cap; post-hoc 300s cutoff = 1/52 StrictCF): DeepSeek-V4.1-Flash-1214 native CUA (max reasoning, full history) on E2 gui-vamp with FR3-patched VAMP (21/52 grasps, 10/52 Orig., 5/52 StrictCF incl. 3/22 shelves). Offline rechecked with 0 changed flags."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 10,
          "pct": 20.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 5,
          "pct": 10.416666666666666,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 10,
            "pct": 19.23076923076923
          },
          "strict_cf_success": {
            "count": 5,
            "pct": 9.615384615384615
          },
          "pure_approach_ok": {
            "count": 52,
            "pct": 100.0
          },
          "pure_retrieval_ok": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "app_gt_mesh_col": {
            "count": 19,
            "pct": 36.53846153846154
          },
          "ret_gt_mesh_col": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "official_zxe": {
            "count": 10,
            "pct": 19.23076923076923
          },
          "grasp_contact_ok": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "retract_contact_ok": {
            "count": 12,
            "pct": 23.076923076923077
          }
        },
        "failure_buckets": {
          "success": 5,
          "physical_grasp_slip": 18,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 10,
          "approach_plan_fail": 0,
          "approach_collision": 19,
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
              "count": 3,
              "pct": 13.636363636363637
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 1,
              "pct": 5.555555555555555
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 912212.5,
          "total_wall_med_ms": 912212.5
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000277,
          "max_target_disp_m": 0.005378,
          "max_distractor_disp_m": 0.029847
        }
      },
      "phase_totals_ms": {
        "build": 0.0,
        "ik": 0.0,
        "plan": 44238855.0
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "gpt-63-astra-codex-e1",
        "method_name": "gpt-6.3-astra (Codex CLI, 300s)",
        "track": "computer_use",
        "mode": "gui-basic",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_3.10.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "OpenAI (evaluated via Codex CLI)"
        ],
        "affiliation": "OpenAI \u00b7 Codex CLI screenshot-and-click harness (low reasoning, 300s cap)",
        "paper_url": null,
        "repo_url": "https://github.com/IRMVLab/fetchbench-leaderboard",
        "commit_sha": "487b6993c511a6d0bd2517f04685b6a6b9110d75",
        "source_ref": "refs/heads/main",
        "date": "2026-12-15",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": 300,
        "hardware": {
          "gpu": "Cloud API",
          "cpu": "Intel(R) Core(TM) i9-14900KF",
          "num_threads": 32,
          "ram_gb": 62.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 300000.0,
          "total_wall_med_ms": 300000.0
        },
        "notes": "Cloud gpt-6.3-astra (low reasoning, 300s wall cap) via ephemeral Codex CLI (0.167.0-alpha.4.1, tools off) on E1 gui-basic. Offline rechecked across 74,308 states (v1 E1+E2) with 0 changed flags."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 3,
          "pct": 6.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 2,
          "pct": 4.166666666666667,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "strict_cf_success": {
            "count": 2,
            "pct": 3.8461538461538463
          },
          "pure_approach_ok": {
            "count": 52,
            "pct": 100.0
          },
          "pure_retrieval_ok": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "app_gt_mesh_col": {
            "count": 30,
            "pct": 57.69230769230769
          },
          "ret_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "official_zxe": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "grasp_contact_ok": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "retract_contact_ok": {
            "count": 13,
            "pct": 25.0
          }
        },
        "failure_buckets": {
          "success": 2,
          "physical_grasp_slip": 15,
          "retrieval_plan_fail": 4,
          "retrieval_collision": 1,
          "approach_plan_fail": 0,
          "approach_collision": 30,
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
              "count": 0,
              "pct": 0.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 1,
              "pct": 12.5
            },
            "strict_cf": {
              "count": 1,
              "pct": 12.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 1,
              "pct": 5.555555555555555
            },
            "strict_cf": {
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 300000.0,
          "total_wall_med_ms": 300000.0
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000277,
          "max_target_disp_m": 0.005378,
          "max_distractor_disp_m": 0.029847
        }
      },
      "phase_totals_ms": {
        "build": 0.0,
        "ik": 0.0,
        "plan": 14801017.0
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "gpt-63-astra-codex-e2",
        "method_name": "gpt-6.3-astra (Codex CLI, 300s)",
        "track": "computer_use",
        "mode": "gui-vamp",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_3.10.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "OpenAI (evaluated via Codex CLI)"
        ],
        "affiliation": "OpenAI \u00b7 Codex CLI screenshot-and-click harness (low reasoning, 300s cap)",
        "paper_url": null,
        "repo_url": "https://github.com/IRMVLab/fetchbench-leaderboard",
        "commit_sha": "487b6993c511a6d0bd2517f04685b6a6b9110d75",
        "source_ref": "refs/heads/main",
        "date": "2026-12-15",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": 300,
        "hardware": {
          "gpu": "Cloud API",
          "cpu": "Intel(R) Core(TM) i9-14900KF",
          "num_threads": 32,
          "ram_gb": 62.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 300000.0,
          "total_wall_med_ms": 300000.0
        },
        "notes": "Cloud gpt-6.3-astra (low reasoning, 300s wall cap) via ephemeral Codex CLI on E2 gui-vamp (depth pregrasp + lateral align + observed-depth VAMP; 30/52 timeouts, 203.8s solved median). Offline rechecked with 0 changed flags."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 18,
          "pct": 36.0,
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
            "count": 18,
            "pct": 34.61538461538461
          },
          "strict_cf_success": {
            "count": 13,
            "pct": 25.0
          },
          "pure_approach_ok": {
            "count": 49,
            "pct": 94.23076923076923
          },
          "pure_retrieval_ok": {
            "count": 30,
            "pct": 57.69230769230769
          },
          "app_gt_mesh_col": {
            "count": 18,
            "pct": 34.61538461538461
          },
          "ret_gt_mesh_col": {
            "count": 17,
            "pct": 32.69230769230769
          },
          "official_zxe": {
            "count": 18,
            "pct": 34.61538461538461
          },
          "grasp_contact_ok": {
            "count": 30,
            "pct": 57.69230769230769
          },
          "retract_contact_ok": {
            "count": 24,
            "pct": 46.15384615384615
          }
        },
        "failure_buckets": {
          "success": 13,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 12,
          "approach_plan_fail": 3,
          "approach_collision": 19,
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
              "count": 6,
              "pct": 75.0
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
              "count": 6,
              "pct": 27.272727272727273
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 4,
              "pct": 22.22222222222222
            },
            "strict_cf": {
              "count": 3,
              "pct": 16.666666666666668
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 300000.0,
          "total_wall_med_ms": 300000.0
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000277,
          "max_target_disp_m": 0.005378,
          "max_distractor_disp_m": 0.029847
        }
      },
      "phase_totals_ms": {
        "build": 0.0,
        "ik": 0.0,
        "plan": 13775638.0
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "gpt-63-astra-freefall-e1",
        "method_name": "gpt-6.3-astra (Freefall, 300s)",
        "track": "computer_use",
        "mode": "gui-basic",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_3.10.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "OpenAI",
          "Walid Boulanouar (Freefall client)"
        ],
        "affiliation": "OpenAI \u00b7 Freefall streaming provider & parser (low reasoning, 300s cap)",
        "paper_url": null,
        "repo_url": "https://github.com/walidboulanouar/freefall",
        "commit_sha": "d61d944c19eb80254e42f7c4b426fc69ef9b9e65",
        "source_ref": "refs/heads/main",
        "date": "2026-12-15",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": 300,
        "hardware": {
          "gpu": "Cloud API",
          "cpu": "Intel(R) Core(TM) i9-14900KF",
          "num_threads": 32,
          "ram_gb": 62.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 201570.5,
          "total_wall_med_ms": 201570.5
        },
        "notes": "Cloud gpt-6.3-astra (low reasoning, 300s wall cap) via persistent Freefall ChatGPTProvider (d61d944c) on E1 gui-basic. Offline rechecked across 88,508 states (Freefall E1+E2) with 0 changed flags."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 1,
          "pct": 2.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 1,
          "pct": 2.0833333333333335,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "strict_cf_success": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "pure_approach_ok": {
            "count": 52,
            "pct": 100.0
          },
          "pure_retrieval_ok": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "app_gt_mesh_col": {
            "count": 34,
            "pct": 65.38461538461539
          },
          "ret_gt_mesh_col": {
            "count": 8,
            "pct": 15.384615384615385
          },
          "official_zxe": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "grasp_contact_ok": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "retract_contact_ok": {
            "count": 11,
            "pct": 21.153846153846153
          }
        },
        "failure_buckets": {
          "success": 1,
          "physical_grasp_slip": 12,
          "retrieval_plan_fail": 2,
          "retrieval_collision": 3,
          "approach_plan_fail": 0,
          "approach_collision": 34,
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
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 1,
              "pct": 5.555555555555555
            },
            "strict_cf": {
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 201570.5,
          "total_wall_med_ms": 201570.5
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000277,
          "max_target_disp_m": 0.005378,
          "max_distractor_disp_m": 0.029847
        }
      },
      "phase_totals_ms": {
        "build": 0.0,
        "ik": 0.0,
        "plan": 10526398.0
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "gpt-63-astra-freefall-e2",
        "method_name": "gpt-6.3-astra (Freefall, 300s)",
        "track": "computer_use",
        "mode": "gui-vamp",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_3.10.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "OpenAI",
          "Walid Boulanouar (Freefall client)"
        ],
        "affiliation": "OpenAI \u00b7 Freefall streaming provider & parser + FR3-patched VAMP (low, 300s)",
        "paper_url": null,
        "repo_url": "https://github.com/walidboulanouar/freefall",
        "commit_sha": "d61d944c19eb80254e42f7c4b426fc69ef9b9e65",
        "source_ref": "refs/heads/main",
        "date": "2026-12-15",
        "verification_tier": "tier3_log_verified",
        "budget_tier": "custom",
        "timeout_s": 300,
        "hardware": {
          "gpu": "Cloud API",
          "cpu": "Intel(R) Core(TM) i9-14900KF",
          "num_threads": 32,
          "ram_gb": 62.6
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 256127.0,
          "total_wall_med_ms": 256127.0
        },
        "notes": "Cloud gpt-6.3-astra (low reasoning, 300s wall cap) via Freefall (d61d944c) on E2 gui-vamp with FR3-patched 7-joint VAMP (22/52 Orig., 15/22 dirty fetches, 7/52 StrictCF). Offline rechecked with 0 changed flags."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 21,
          "pct": 42.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 7,
          "pct": 14.583333333333334,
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
            "count": 7,
            "pct": 13.461538461538462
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
            "count": 23,
            "pct": 44.23076923076923
          },
          "ret_gt_mesh_col": {
            "count": 22,
            "pct": 42.30769230769231
          },
          "official_zxe": {
            "count": 22,
            "pct": 42.30769230769231
          },
          "grasp_contact_ok": {
            "count": 33,
            "pct": 63.46153846153846
          },
          "retract_contact_ok": {
            "count": 27,
            "pct": 51.92307692307692
          }
        },
        "failure_buckets": {
          "success": 7,
          "physical_grasp_slip": 9,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 9,
          "approach_plan_fail": 4,
          "approach_collision": 23,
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
              "count": 0,
              "pct": 0.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 5,
              "pct": 62.5
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 9,
              "pct": 40.90909090909091
            },
            "strict_cf": {
              "count": 4,
              "pct": 18.181818181818183
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 6,
              "pct": 33.333333333333336
            },
            "strict_cf": {
              "count": 3,
              "pct": 16.666666666666668
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 0.0,
          "ik_med_ms": 0.0,
          "plan_med_ms": 256127.0,
          "total_wall_med_ms": 256127.0
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.000277,
          "max_target_disp_m": 0.005378,
          "max_distractor_disp_m": 0.029847
        }
      },
      "phase_totals_ms": {
        "build": 0.0,
        "ik": 0.0,
        "plan": 12093046.0
      },
      "audit": "log_in_process",
      "pack_verified": true,
      "attestation": null
    },
    {
      "meta": {
        "submission_id": "contact-graspnet-full-pc",
        "method_name": "Contact-GraspNet",
        "track": "grasp_planning",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Martin Sundermeyer",
          "Arsalan Mousavian",
          "Rudolph Triebel",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research / DLR (ICRA 2021, PyTorch port, Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA48506.2021.9561877",
        "repo_url": "https://github.com/elchun/contact_graspnet_pytorch",
        "commit_sha": "2d71da4e50a04aa353352d1cae99f20f7022145b",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 82.129305,
          "ik_med_ms": 791.134,
          "plan_med_ms": 1357.5677190000001,
          "total_wall_med_ms": 2206.4081455
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): Contact-GraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.2",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 19,
          "pct": 38.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 13,
          "pct": 27.083333333333332,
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
            "count": 13,
            "pct": 25.0
          },
          "pure_approach_ok": {
            "count": 39,
            "pct": 75.0
          },
          "pure_retrieval_ok": {
            "count": 24,
            "pct": 46.15384615384615
          },
          "app_gt_mesh_col": {
            "count": 2,
            "pct": 3.8461538461538463
          },
          "ret_gt_mesh_col": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "official_zxe": {
            "count": 18,
            "pct": 34.61538461538461
          },
          "grasp_contact_ok": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "retract_contact_ok": {
            "count": 29,
            "pct": 55.76923076923077
          }
        },
        "failure_buckets": {
          "success": 13,
          "physical_grasp_slip": 9,
          "retrieval_plan_fail": 7,
          "retrieval_collision": 8,
          "approach_plan_fail": 13,
          "approach_collision": 2,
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
              "count": 3,
              "pct": 75.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 6,
              "pct": 75.0
            },
            "strict_cf": {
              "count": 5,
              "pct": 62.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 8,
              "pct": 36.36363636363637
            },
            "strict_cf": {
              "count": 5,
              "pct": 22.727272727272727
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 2,
              "pct": 11.11111111111111
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 82.129305,
          "ik_med_ms": 791.134,
          "plan_med_ms": 1357.5677190000001,
          "total_wall_med_ms": 2206.4081455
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
        "build": 4769.357069,
        "ik": 64000.766000000025,
        "plan": 117909.12150000001
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "contact-graspnet-mesh",
        "method_name": "Contact-GraspNet",
        "track": "grasp_planning",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Martin Sundermeyer",
          "Arsalan Mousavian",
          "Rudolph Triebel",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research / DLR (ICRA 2021, PyTorch port, Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA48506.2021.9561877",
        "repo_url": "https://github.com/elchun/contact_graspnet_pytorch",
        "commit_sha": "2d71da4e50a04aa353352d1cae99f20f7022145b",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 192.200013,
          "ik_med_ms": 151.584,
          "plan_med_ms": 770.1898779999999,
          "total_wall_med_ms": 1299.2180130000002
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): Contact-GraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.2",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 22,
          "pct": 44.0,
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
            "count": 23,
            "pct": 44.23076923076923
          },
          "strict_cf_success": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "pure_approach_ok": {
            "count": 37,
            "pct": 71.15384615384616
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
            "count": 0,
            "pct": 0.0
          },
          "official_zxe": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "grasp_contact_ok": {
            "count": 34,
            "pct": 65.38461538461539
          },
          "retract_contact_ok": {
            "count": 32,
            "pct": 61.53846153846154
          }
        },
        "failure_buckets": {
          "success": 21,
          "physical_grasp_slip": 6,
          "retrieval_plan_fail": 8,
          "retrieval_collision": 2,
          "approach_plan_fail": 15,
          "approach_collision": 0,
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
              "count": 3,
              "pct": 75.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 7,
              "pct": 87.5
            },
            "strict_cf": {
              "count": 7,
              "pct": 87.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 10,
              "pct": 45.45454545454545
            },
            "strict_cf": {
              "count": 9,
              "pct": 40.90909090909091
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 3,
              "pct": 16.666666666666668
            },
            "strict_cf": {
              "count": 2,
              "pct": 11.11111111111111
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 192.200013,
          "ik_med_ms": 151.584,
          "plan_med_ms": 770.1898779999999,
          "total_wall_med_ms": 1299.2180130000002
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
        "build": 11052.195782999997,
        "ik": 12879.785000000002,
        "plan": 79157.922375
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "contact-graspnet-partial-pc",
        "method_name": "Contact-GraspNet",
        "track": "grasp_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Martin Sundermeyer",
          "Arsalan Mousavian",
          "Rudolph Triebel",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research / DLR (ICRA 2021, PyTorch port, Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA48506.2021.9561877",
        "repo_url": "https://github.com/elchun/contact_graspnet_pytorch",
        "commit_sha": "2d71da4e50a04aa353352d1cae99f20f7022145b",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 168.716636,
          "ik_med_ms": 503.3775,
          "plan_med_ms": 1189.9029845,
          "total_wall_med_ms": 2013.4693075
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): Contact-GraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.2",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 13,
          "pct": 26.0,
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
            "count": 13,
            "pct": 25.0
          },
          "strict_cf_success": {
            "count": 5,
            "pct": 9.615384615384615
          },
          "pure_approach_ok": {
            "count": 39,
            "pct": 75.0
          },
          "pure_retrieval_ok": {
            "count": 29,
            "pct": 55.76923076923077
          },
          "app_gt_mesh_col": {
            "count": 5,
            "pct": 9.615384615384615
          },
          "ret_gt_mesh_col": {
            "count": 18,
            "pct": 34.61538461538461
          },
          "official_zxe": {
            "count": 11,
            "pct": 21.153846153846153
          },
          "grasp_contact_ok": {
            "count": 28,
            "pct": 53.84615384615385
          },
          "retract_contact_ok": {
            "count": 24,
            "pct": 46.15384615384615
          }
        },
        "failure_buckets": {
          "success": 5,
          "physical_grasp_slip": 10,
          "retrieval_plan_fail": 4,
          "retrieval_collision": 15,
          "approach_plan_fail": 13,
          "approach_collision": 5,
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
              "count": 3,
              "pct": 37.5
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 7,
              "pct": 31.818181818181817
            },
            "strict_cf": {
              "count": 4,
              "pct": 18.181818181818183
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 3,
              "pct": 16.666666666666668
            },
            "strict_cf": {
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 168.716636,
          "ik_med_ms": 503.3775,
          "plan_med_ms": 1189.9029845,
          "total_wall_med_ms": 2013.4693075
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
        "build": 9298.744678999998,
        "ik": 38017.697,
        "plan": 111676.61555999999
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "economicgrasp-partial-pc",
        "method_name": "EconomicGrasp",
        "track": "grasp_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Xiao-Ming Wu",
          "Jia-Feng Cai",
          "Jian-Jian Jiang",
          "Dian Zheng",
          "Yi-Lin Wei",
          "Wei-Shi Zheng"
        ],
        "affiliation": "Sun Yat-sen University (ECCV 2024, GraspNet-1B Realsense, locked OMPL Track B)",
        "paper_url": "https://doi.org/10.1007/978-3-031-73383-3_21",
        "repo_url": "https://github.com/iSEE-Laboratory/EconomicGrasp",
        "commit_sha": "4119bdcd6bf5d3712a110f78ca87504dd359eec0",
        "source_ref": "refs/heads/main",
        "date": "2026-12-15",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7B13 64-Core Processor",
          "num_threads": 128,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 158.26381199999997,
          "ik_med_ms": 1106.887,
          "plan_med_ms": 873.066786,
          "total_wall_med_ms": 2444.3639085
        },
        "notes": "RTX 4090 Track B Partial-PC (locked OMPL RRT-Connect, cap 200): EconomicGrasp Realsense MinkUNet dual-view camera-frame inference, analytical GraspNet-1B to panda_hand frame.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.1.0",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 15,
          "pct": 30.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 5,
          "pct": 10.416666666666666,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "strict_cf_success": {
            "count": 5,
            "pct": 9.615384615384615
          },
          "pure_approach_ok": {
            "count": 48,
            "pct": 92.3076923076923
          },
          "pure_retrieval_ok": {
            "count": 32,
            "pct": 61.53846153846154
          },
          "app_gt_mesh_col": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "ret_gt_mesh_col": {
            "count": 24,
            "pct": 46.15384615384615
          },
          "official_zxe": {
            "count": 13,
            "pct": 25.0
          },
          "grasp_contact_ok": {
            "count": 36,
            "pct": 69.23076923076923
          },
          "retract_contact_ok": {
            "count": 33,
            "pct": 63.46153846153846
          }
        },
        "failure_buckets": {
          "success": 5,
          "physical_grasp_slip": 8,
          "retrieval_plan_fail": 8,
          "retrieval_collision": 20,
          "approach_plan_fail": 4,
          "approach_collision": 7,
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
              "count": 4,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 1,
              "pct": 12.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 4,
              "pct": 18.181818181818183
            },
            "strict_cf": {
              "count": 3,
              "pct": 13.636363636363637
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
          "build_med_ms": 158.26381199999997,
          "ik_med_ms": 1106.887,
          "plan_med_ms": 873.066786,
          "total_wall_med_ms": 2444.3639085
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
        "build": 9701.767508000003,
        "ik": 55138.877,
        "plan": 122326.46909600003
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-15",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "edgegraspnet-full-pc",
        "method_name": "EdgeGraspNet",
        "track": "grasp_planning",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Haojie Huang",
          "Dian Wang",
          "Xupeng Zhu",
          "Robin Walters",
          "Robert Platt"
        ],
        "affiliation": "Northeastern University (ICRA 2023, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160728",
        "repo_url": "https://github.com/HaojHuang/Edge-Grasp-Network",
        "commit_sha": "4a38e4a08a00fc61bc4d51098eb0e01c4a28cd47",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 102.066541,
          "ik_med_ms": 2170.5685000000003,
          "plan_med_ms": 574.2024005,
          "total_wall_med_ms": 3552.3342085
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): EdgeGraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.2",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 16,
          "pct": 32.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 7,
          "pct": 14.583333333333334,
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
            "count": 9,
            "pct": 17.307692307692307
          },
          "pure_approach_ok": {
            "count": 43,
            "pct": 82.6923076923077
          },
          "pure_retrieval_ok": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "app_gt_mesh_col": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "ret_gt_mesh_col": {
            "count": 8,
            "pct": 15.384615384615385
          },
          "official_zxe": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "grasp_contact_ok": {
            "count": 29,
            "pct": 55.76923076923077
          },
          "retract_contact_ok": {
            "count": 28,
            "pct": 53.84615384615385
          }
        },
        "failure_buckets": {
          "success": 9,
          "physical_grasp_slip": 11,
          "retrieval_plan_fail": 5,
          "retrieval_collision": 9,
          "approach_plan_fail": 9,
          "approach_collision": 9,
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
              "count": 2,
              "pct": 25.0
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
          "build_med_ms": 102.066541,
          "ik_med_ms": 2170.5685000000003,
          "plan_med_ms": 574.2024005,
          "total_wall_med_ms": 3552.3342085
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
        "build": 6068.568091,
        "ik": 119746.94400000005,
        "plan": 86893.58600000001
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "edgegraspnet-mesh",
        "method_name": "EdgeGraspNet",
        "track": "grasp_planning",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Haojie Huang",
          "Dian Wang",
          "Xupeng Zhu",
          "Robin Walters",
          "Robert Platt"
        ],
        "affiliation": "Northeastern University (ICRA 2023, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160728",
        "repo_url": "https://github.com/HaojHuang/Edge-Grasp-Network",
        "commit_sha": "4a38e4a08a00fc61bc4d51098eb0e01c4a28cd47",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 201.698362,
          "ik_med_ms": 593.7529999999999,
          "plan_med_ms": 136.8963485,
          "total_wall_med_ms": 1139.736953
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): EdgeGraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.2",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 25,
          "pct": 50.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 21,
          "pct": 43.75,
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
            "count": 23,
            "pct": 44.23076923076923
          },
          "pure_approach_ok": {
            "count": 48,
            "pct": 92.3076923076923
          },
          "pure_retrieval_ok": {
            "count": 36,
            "pct": 69.23076923076923
          },
          "app_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "ret_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "official_zxe": {
            "count": 23,
            "pct": 44.23076923076923
          },
          "grasp_contact_ok": {
            "count": 34,
            "pct": 65.38461538461539
          },
          "retract_contact_ok": {
            "count": 31,
            "pct": 59.61538461538461
          }
        },
        "failure_buckets": {
          "success": 23,
          "physical_grasp_slip": 15,
          "retrieval_plan_fail": 5,
          "retrieval_collision": 4,
          "approach_plan_fail": 4,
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
              "count": 13,
              "pct": 59.09090909090909
            },
            "strict_cf": {
              "count": 13,
              "pct": 59.09090909090909
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 8,
              "pct": 44.44444444444444
            },
            "strict_cf": {
              "count": 5,
              "pct": 27.77777777777778
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 201.698362,
          "ik_med_ms": 593.7529999999999,
          "plan_med_ms": 136.8963485,
          "total_wall_med_ms": 1139.736953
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
        "build": 12357.726165000004,
        "ik": 30990.940000000002,
        "plan": 52763.842564
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "edgegraspnet-partial-pc",
        "method_name": "EdgeGraspNet",
        "track": "grasp_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Haojie Huang",
          "Dian Wang",
          "Xupeng Zhu",
          "Robin Walters",
          "Robert Platt"
        ],
        "affiliation": "Northeastern University (ICRA 2023, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160728",
        "repo_url": "https://github.com/HaojHuang/Edge-Grasp-Network",
        "commit_sha": "4a38e4a08a00fc61bc4d51098eb0e01c4a28cd47",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 148.898193,
          "ik_med_ms": 1050.982,
          "plan_med_ms": 246.6833435,
          "total_wall_med_ms": 1554.4531925000001
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): EdgeGraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.2",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 18,
          "pct": 36.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 7,
          "pct": 14.583333333333334,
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
            "count": 9,
            "pct": 17.307692307692307
          },
          "pure_approach_ok": {
            "count": 43,
            "pct": 82.6923076923077
          },
          "pure_retrieval_ok": {
            "count": 30,
            "pct": 57.69230769230769
          },
          "app_gt_mesh_col": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "ret_gt_mesh_col": {
            "count": 13,
            "pct": 25.0
          },
          "official_zxe": {
            "count": 17,
            "pct": 32.69230769230769
          },
          "grasp_contact_ok": {
            "count": 35,
            "pct": 67.3076923076923
          },
          "retract_contact_ok": {
            "count": 35,
            "pct": 67.3076923076923
          }
        },
        "failure_buckets": {
          "success": 9,
          "physical_grasp_slip": 8,
          "retrieval_plan_fail": 8,
          "retrieval_collision": 12,
          "approach_plan_fail": 9,
          "approach_collision": 6,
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
              "count": 1,
              "pct": 12.5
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
          "build_med_ms": 148.898193,
          "ik_med_ms": 1050.982,
          "plan_med_ms": 246.6833435,
          "total_wall_med_ms": 1554.4531925000001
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
        "build": 9413.426438999999,
        "ik": 66074.406,
        "plan": 43003.77975000001
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "finegrasp-partial-pc",
        "method_name": "FineGrasp",
        "track": "grasp_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Yun Du",
          "Mengao Zhao",
          "Tianwei Lin",
          "Yiwei Jin",
          "Chaodong Huang",
          "Zhizhong Su"
        ],
        "affiliation": "Horizon Robotics (arXiv 2025, GraspNet-1B Realsense, locked OMPL Track B)",
        "paper_url": "https://arxiv.org/abs/2507.05978",
        "repo_url": "https://github.com/HorizonRobotics/robo_orchard_lab",
        "commit_sha": "c2e558a297b611c2fe43e12ccbe034416e25e599",
        "source_ref": "refs/heads/master",
        "date": "2026-12-15",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7B13 64-Core Processor",
          "num_threads": 128,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 158.00681,
          "ik_med_ms": 1372.475,
          "plan_med_ms": 655.88261,
          "total_wall_med_ms": 2509.2582585
        },
        "notes": "RTX 4090 Track B Partial-PC (locked OMPL RRT-Connect, cap 200): FineGrasp Realsense MinkUNet+normals dual-view camera-frame inference, analytical GraspNet-1B to panda_hand frame.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.1.0",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 10,
          "pct": 20.0,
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
            "count": 10,
            "pct": 19.23076923076923
          },
          "strict_cf_success": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "pure_approach_ok": {
            "count": 45,
            "pct": 86.53846153846153
          },
          "pure_retrieval_ok": {
            "count": 32,
            "pct": 61.53846153846154
          },
          "app_gt_mesh_col": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "ret_gt_mesh_col": {
            "count": 22,
            "pct": 42.30769230769231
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
          "physical_grasp_slip": 6,
          "retrieval_plan_fail": 6,
          "retrieval_collision": 20,
          "approach_plan_fail": 7,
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
              "count": 2,
              "pct": 25.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 5,
              "pct": 22.727272727272727
            },
            "strict_cf": {
              "count": 2,
              "pct": 9.090909090909092
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 1,
              "pct": 5.555555555555555
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 158.00681,
          "ik_med_ms": 1372.475,
          "plan_med_ms": 655.88261,
          "total_wall_med_ms": 2509.2582585
        },
        "settle_diagnostics": {
          "n_checked": 52,
          "n_dropped": 0,
          "max_target_drop_z_m": 0.00186,
          "max_target_disp_m": 0.00552,
          "max_distractor_disp_m": 0.022393
        }
      },
      "phase_totals_ms": {
        "build": 9141.674818000001,
        "ik": 68074.43599999999,
        "plan": 81722.97399299999
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-15",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "graspgen-full-pc",
        "method_name": "GraspGen",
        "track": "grasp_planning",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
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
        "affiliation": "NVIDIA Research (ICRA 2026, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA57385.2026.11696426",
        "repo_url": "https://github.com/NVlabs/GraspGen",
        "commit_sha": "2dd8852e1be60f5f9d277fafcc621835cdf59110",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 94.9424985,
          "ik_med_ms": 2918.592,
          "plan_med_ms": 702.030268,
          "total_wall_med_ms": 4045.3850684999998
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): GraspGen diffusion grasps.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.2",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 17,
          "pct": 34.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 13,
          "pct": 27.083333333333332,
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
            "count": 14,
            "pct": 26.923076923076923
          },
          "pure_approach_ok": {
            "count": 37,
            "pct": 71.15384615384616
          },
          "pure_retrieval_ok": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "app_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "ret_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "official_zxe": {
            "count": 17,
            "pct": 32.69230769230769
          },
          "grasp_contact_ok": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "retract_contact_ok": {
            "count": 29,
            "pct": 55.76923076923077
          }
        },
        "failure_buckets": {
          "success": 14,
          "physical_grasp_slip": 9,
          "retrieval_plan_fail": 8,
          "retrieval_collision": 5,
          "approach_plan_fail": 15,
          "approach_collision": 1,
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
              "count": 6,
              "pct": 33.333333333333336
            },
            "strict_cf": {
              "count": 3,
              "pct": 16.666666666666668
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 94.9424985,
          "ik_med_ms": 2918.592,
          "plan_med_ms": 702.030268,
          "total_wall_med_ms": 4045.3850684999998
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
        "build": 6380.128435999998,
        "ik": 146363.713,
        "plan": 98772.70844000002
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "graspgen-mesh",
        "method_name": "GraspGen",
        "track": "grasp_planning",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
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
        "affiliation": "NVIDIA Research (ICRA 2026, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA57385.2026.11696426",
        "repo_url": "https://github.com/NVlabs/GraspGen",
        "commit_sha": "2dd8852e1be60f5f9d277fafcc621835cdf59110",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 193.3736535,
          "ik_med_ms": 635.9755,
          "plan_med_ms": 146.34866,
          "total_wall_med_ms": 1133.4588600000002
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): GraspGen diffusion grasps.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.2",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 23,
          "pct": 46.0,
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
            "count": 24,
            "pct": 46.15384615384615
          },
          "strict_cf_success": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "pure_approach_ok": {
            "count": 38,
            "pct": 73.07692307692308
          },
          "pure_retrieval_ok": {
            "count": 26,
            "pct": 50.0
          },
          "app_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "ret_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "official_zxe": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "grasp_contact_ok": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "retract_contact_ok": {
            "count": 31,
            "pct": 59.61538461538461
          }
        },
        "failure_buckets": {
          "success": 21,
          "physical_grasp_slip": 7,
          "retrieval_plan_fail": 6,
          "retrieval_collision": 4,
          "approach_plan_fail": 14,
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
              "count": 4,
              "pct": 22.22222222222222
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 193.3736535,
          "ik_med_ms": 635.9755,
          "plan_med_ms": 146.34866,
          "total_wall_med_ms": 1133.4588600000002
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
        "build": 11066.14661,
        "ik": 35718.76699999999,
        "plan": 24486.885326
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "graspgen-partial-pc",
        "method_name": "GraspGen",
        "track": "grasp_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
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
        "affiliation": "NVIDIA Research (ICRA 2026, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA57385.2026.11696426",
        "repo_url": "https://github.com/NVlabs/GraspGen",
        "commit_sha": "2dd8852e1be60f5f9d277fafcc621835cdf59110",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 141.135245,
          "ik_med_ms": 1356.429,
          "plan_med_ms": 344.3795495,
          "total_wall_med_ms": 1934.695118
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): GraspGen diffusion grasps.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.2",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 14,
          "pct": 28.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 5,
          "pct": 10.416666666666666,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "strict_cf_success": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "pure_approach_ok": {
            "count": 41,
            "pct": 78.84615384615384
          },
          "pure_retrieval_ok": {
            "count": 26,
            "pct": 50.0
          },
          "app_gt_mesh_col": {
            "count": 5,
            "pct": 9.615384615384615
          },
          "ret_gt_mesh_col": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "official_zxe": {
            "count": 11,
            "pct": 21.153846153846153
          },
          "grasp_contact_ok": {
            "count": 28,
            "pct": 53.84615384615385
          },
          "retract_contact_ok": {
            "count": 26,
            "pct": 50.0
          }
        },
        "failure_buckets": {
          "success": 6,
          "physical_grasp_slip": 7,
          "retrieval_plan_fail": 8,
          "retrieval_collision": 15,
          "approach_plan_fail": 11,
          "approach_collision": 5,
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
              "count": 2,
              "pct": 25.0
            },
            "strict_cf": {
              "count": 1,
              "pct": 12.5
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
          "build_med_ms": 141.135245,
          "ik_med_ms": 1356.429,
          "plan_med_ms": 344.3795495,
          "total_wall_med_ms": 1934.695118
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
        "build": 8664.268776999997,
        "ik": 83339.02399999999,
        "plan": 57046.20099600001
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "m2t2-full-pc",
        "method_name": "M2T2",
        "track": "grasp_planning",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Wentao Yuan",
          "Adithyavairavan Murali",
          "Arsalan Mousavian",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research / University of Washington (CoRL 2023, Track B)",
        "paper_url": "https://proceedings.mlr.press/v229/yuan23a.html",
        "repo_url": "https://github.com/NVlabs/M2T2",
        "commit_sha": "be2e5f6feae2f961615ab0f7b643f0f98b0c3a50",
        "source_ref": "refs/heads/master",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 67.276408,
          "ik_med_ms": 471.47,
          "plan_med_ms": 1174.4209205000002,
          "total_wall_med_ms": 2819.5438784999997
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): M2T2 masked transformer.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.2",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 17,
          "pct": 34.0,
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
            "count": 17,
            "pct": 32.69230769230769
          },
          "strict_cf_success": {
            "count": 12,
            "pct": 23.076923076923077
          },
          "pure_approach_ok": {
            "count": 30,
            "pct": 57.69230769230769
          },
          "pure_retrieval_ok": {
            "count": 20,
            "pct": 38.46153846153846
          },
          "app_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "ret_gt_mesh_col": {
            "count": 2,
            "pct": 3.8461538461538463
          },
          "official_zxe": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "grasp_contact_ok": {
            "count": 28,
            "pct": 53.84615384615385
          },
          "retract_contact_ok": {
            "count": 27,
            "pct": 51.92307692307692
          }
        },
        "failure_buckets": {
          "success": 12,
          "physical_grasp_slip": 4,
          "retrieval_plan_fail": 7,
          "retrieval_collision": 4,
          "approach_plan_fail": 22,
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
              "count": 7,
              "pct": 87.5
            },
            "strict_cf": {
              "count": 7,
              "pct": 87.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 5,
              "pct": 22.727272727272727
            },
            "strict_cf": {
              "count": 3,
              "pct": 13.636363636363637
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 3,
              "pct": 16.666666666666668
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 67.276408,
          "ik_med_ms": 471.47,
          "plan_med_ms": 1174.4209205000002,
          "total_wall_med_ms": 2819.5438784999997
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
        "build": 5080.957771999999,
        "ik": 63850.425,
        "plan": 125740.38779400001
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "m2t2-mesh",
        "method_name": "M2T2",
        "track": "grasp_planning",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Wentao Yuan",
          "Adithyavairavan Murali",
          "Arsalan Mousavian",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research / University of Washington (CoRL 2023, Track B)",
        "paper_url": "https://proceedings.mlr.press/v229/yuan23a.html",
        "repo_url": "https://github.com/NVlabs/M2T2",
        "commit_sha": "be2e5f6feae2f961615ab0f7b643f0f98b0c3a50",
        "source_ref": "refs/heads/master",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 187.337194,
          "ik_med_ms": 238.386,
          "plan_med_ms": 393.128146,
          "total_wall_med_ms": 1077.0966199999998
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): M2T2 masked transformer.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.2",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 23,
          "pct": 46.0,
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
            "count": 23,
            "pct": 44.23076923076923
          },
          "strict_cf_success": {
            "count": 20,
            "pct": 38.46153846153846
          },
          "pure_approach_ok": {
            "count": 34,
            "pct": 65.38461538461539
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
            "count": 2,
            "pct": 3.8461538461538463
          },
          "official_zxe": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "grasp_contact_ok": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "retract_contact_ok": {
            "count": 31,
            "pct": 59.61538461538461
          }
        },
        "failure_buckets": {
          "success": 20,
          "physical_grasp_slip": 6,
          "retrieval_plan_fail": 4,
          "retrieval_collision": 4,
          "approach_plan_fail": 18,
          "approach_collision": 0,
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
              "count": 3,
              "pct": 75.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 7,
              "pct": 87.5
            },
            "strict_cf": {
              "count": 7,
              "pct": 87.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 6,
              "pct": 27.272727272727273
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
          "build_med_ms": 187.337194,
          "ik_med_ms": 238.386,
          "plan_med_ms": 393.128146,
          "total_wall_med_ms": 1077.0966199999998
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
        "build": 10175.812901999998,
        "ik": 20795.269000000008,
        "plan": 46566.459409999996
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "m2t2-partial-pc",
        "method_name": "M2T2",
        "track": "grasp_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Wentao Yuan",
          "Adithyavairavan Murali",
          "Arsalan Mousavian",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research / University of Washington (CoRL 2023, Track B)",
        "paper_url": "https://proceedings.mlr.press/v229/yuan23a.html",
        "repo_url": "https://github.com/NVlabs/M2T2",
        "commit_sha": "be2e5f6feae2f961615ab0f7b643f0f98b0c3a50",
        "source_ref": "refs/heads/master",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 151.9264365,
          "ik_med_ms": 346.75149999999996,
          "plan_med_ms": 823.932805,
          "total_wall_med_ms": 2024.6835375
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): M2T2 masked transformer.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.2",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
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
            "count": 29,
            "pct": 55.76923076923077
          },
          "pure_retrieval_ok": {
            "count": 17,
            "pct": 32.69230769230769
          },
          "app_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "ret_gt_mesh_col": {
            "count": 12,
            "pct": 23.076923076923077
          },
          "official_zxe": {
            "count": 10,
            "pct": 19.23076923076923
          },
          "grasp_contact_ok": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "retract_contact_ok": {
            "count": 23,
            "pct": 44.23076923076923
          }
        },
        "failure_buckets": {
          "success": 4,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 8,
          "retrieval_collision": 9,
          "approach_plan_fail": 23,
          "approach_collision": 3,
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
              "count": 4,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 1,
              "pct": 12.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 3,
              "pct": 13.636363636363637
            },
            "strict_cf": {
              "count": 2,
              "pct": 9.090909090909092
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 3,
              "pct": 16.666666666666668
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 151.9264365,
          "ik_med_ms": 346.75149999999996,
          "plan_med_ms": 823.932805,
          "total_wall_med_ms": 2024.6835375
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
        "build": 7989.441228000002,
        "ik": 40233.125000000015,
        "plan": 76083.79491799997
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "rngnet-partial-pc",
        "method_name": "RNGNet",
        "track": "grasp_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Siang Chen",
          "Pengwei Xie",
          "Wei Tang",
          "Dingchang Hu",
          "Yixiang Dai",
          "Guijin Wang"
        ],
        "affiliation": "Tsinghua University (CoRL 2024, GraspNet-1B Realsense RGB-D, locked OMPL Track B)",
        "paper_url": "https://proceedings.mlr.press/v270/chen25c.html",
        "repo_url": "https://github.com/THU-VCLab/RegionNormalizedGrasp",
        "commit_sha": "25a60d0a4232e9e6061193200837dc4f8a18a508",
        "source_ref": "refs/heads/main",
        "date": "2026-12-15",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7B13 64-Core Processor",
          "num_threads": 128,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 317.490312,
          "ik_med_ms": 799.6815,
          "plan_med_ms": 1180.0249535,
          "total_wall_med_ms": 2453.156299
        },
        "notes": "RTX 4090 Track B Partial-PC (locked OMPL RRT-Connect, cap 200): RNGNet Realsense dual calibrated RGB-D (cam_left/cam_right) with target mask, analytical GraspNet-1B to panda_hand.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.1.0",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 14,
          "pct": 28.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 6,
          "pct": 12.5,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "strict_cf_success": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "pure_approach_ok": {
            "count": 51,
            "pct": 98.07692307692308
          },
          "pure_retrieval_ok": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "app_gt_mesh_col": {
            "count": 10,
            "pct": 19.23076923076923
          },
          "ret_gt_mesh_col": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "official_zxe": {
            "count": 13,
            "pct": 25.0
          },
          "grasp_contact_ok": {
            "count": 28,
            "pct": 53.84615384615385
          },
          "retract_contact_ok": {
            "count": 29,
            "pct": 55.76923076923077
          }
        },
        "failure_buckets": {
          "success": 7,
          "physical_grasp_slip": 10,
          "retrieval_plan_fail": 8,
          "retrieval_collision": 16,
          "approach_plan_fail": 1,
          "approach_collision": 10,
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
              "count": 3,
              "pct": 13.636363636363637
            },
            "strict_cf": {
              "count": 2,
              "pct": 9.090909090909092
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
          "build_med_ms": 317.490312,
          "ik_med_ms": 799.6815,
          "plan_med_ms": 1180.0249535,
          "total_wall_med_ms": 2453.156299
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
        "build": 17093.333758999997,
        "ik": 40755.84999999999,
        "plan": 127646.60116899996
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-15",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "vn-edgegraspnet-full-pc",
        "method_name": "VN-EdgeGraspNet",
        "track": "grasp_planning",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Haojie Huang",
          "Dian Wang",
          "Xupeng Zhu",
          "Robin Walters",
          "Robert Platt"
        ],
        "affiliation": "Northeastern University (ICRA 2023 Vector-Neuron variant, Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160728",
        "repo_url": "https://github.com/HaojHuang/Edge-Grasp-Network",
        "commit_sha": "4a38e4a08a00fc61bc4d51098eb0e01c4a28cd47",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 103.3447495,
          "ik_med_ms": 2321.174,
          "plan_med_ms": 724.8738945,
          "total_wall_med_ms": 3975.405052
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): VN-EdgeGraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.2",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 19,
          "pct": 38.0,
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
            "count": 20,
            "pct": 38.46153846153846
          },
          "strict_cf_success": {
            "count": 13,
            "pct": 25.0
          },
          "pure_approach_ok": {
            "count": 43,
            "pct": 82.6923076923077
          },
          "pure_retrieval_ok": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "app_gt_mesh_col": {
            "count": 7,
            "pct": 13.461538461538462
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
            "count": 34,
            "pct": 65.38461538461539
          },
          "retract_contact_ok": {
            "count": 33,
            "pct": 63.46153846153846
          }
        },
        "failure_buckets": {
          "success": 13,
          "physical_grasp_slip": 9,
          "retrieval_plan_fail": 7,
          "retrieval_collision": 7,
          "approach_plan_fail": 9,
          "approach_collision": 7,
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
          "build_med_ms": 103.3447495,
          "ik_med_ms": 2321.174,
          "plan_med_ms": 724.8738945,
          "total_wall_med_ms": 3975.405052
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
        "build": 6116.844368999997,
        "ik": 124381.55700000003,
        "plan": 110719.95703199999
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "vn-edgegraspnet-mesh",
        "method_name": "VN-EdgeGraspNet",
        "track": "grasp_planning",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Haojie Huang",
          "Dian Wang",
          "Xupeng Zhu",
          "Robin Walters",
          "Robert Platt"
        ],
        "affiliation": "Northeastern University (ICRA 2023 Vector-Neuron variant, Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160728",
        "repo_url": "https://github.com/HaojHuang/Edge-Grasp-Network",
        "commit_sha": "4a38e4a08a00fc61bc4d51098eb0e01c4a28cd47",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 201.30546249999998,
          "ik_med_ms": 590.22,
          "plan_med_ms": 198.1881575,
          "total_wall_med_ms": 1194.031778
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): VN-EdgeGraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.2",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 28,
          "pct": 56.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 24,
          "pct": 50.0,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 29,
            "pct": 55.76923076923077
          },
          "strict_cf_success": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "pure_approach_ok": {
            "count": 48,
            "pct": 92.3076923076923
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
            "count": 3,
            "pct": 5.769230769230769
          },
          "official_zxe": {
            "count": 26,
            "pct": 50.0
          },
          "grasp_contact_ok": {
            "count": 35,
            "pct": 67.3076923076923
          },
          "retract_contact_ok": {
            "count": 33,
            "pct": 63.46153846153846
          }
        },
        "failure_buckets": {
          "success": 25,
          "physical_grasp_slip": 13,
          "retrieval_plan_fail": 5,
          "retrieval_collision": 4,
          "approach_plan_fail": 4,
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
              "count": 11,
              "pct": 50.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 10,
              "pct": 55.55555555555556
            },
            "strict_cf": {
              "count": 6,
              "pct": 33.333333333333336
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 201.30546249999998,
          "ik_med_ms": 590.22,
          "plan_med_ms": 198.1881575,
          "total_wall_med_ms": 1194.031778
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
        "build": 12266.057282,
        "ik": 28450.09000000001,
        "plan": 61777.175287000005
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "vn-edgegraspnet-partial-pc",
        "method_name": "VN-EdgeGraspNet",
        "track": "grasp_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "external_tcp",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Haojie Huang",
          "Dian Wang",
          "Xupeng Zhu",
          "Robin Walters",
          "Robert Platt"
        ],
        "affiliation": "Northeastern University (ICRA 2023 Vector-Neuron variant, Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160728",
        "repo_url": "https://github.com/HaojHuang/Edge-Grasp-Network",
        "commit_sha": "4a38e4a08a00fc61bc4d51098eb0e01c4a28cd47",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 127.48760999999999,
          "ik_med_ms": 1014.9215,
          "plan_med_ms": 286.01050599999996,
          "total_wall_med_ms": 1586.0015275
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): VN-EdgeGraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.2",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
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
            "count": 43,
            "pct": 82.6923076923077
          },
          "pure_retrieval_ok": {
            "count": 30,
            "pct": 57.69230769230769
          },
          "app_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "ret_gt_mesh_col": {
            "count": 17,
            "pct": 32.69230769230769
          },
          "official_zxe": {
            "count": 19,
            "pct": 36.53846153846154
          },
          "grasp_contact_ok": {
            "count": 35,
            "pct": 67.3076923076923
          },
          "retract_contact_ok": {
            "count": 35,
            "pct": 67.3076923076923
          }
        },
        "failure_buckets": {
          "success": 9,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 8,
          "retrieval_collision": 18,
          "approach_plan_fail": 9,
          "approach_collision": 3,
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
              "count": 3,
              "pct": 75.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 4,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 1,
              "pct": 12.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 9,
              "pct": 40.90909090909091
            },
            "strict_cf": {
              "count": 5,
              "pct": 22.727272727272727
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 4,
              "pct": 22.22222222222222
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 127.48760999999999,
          "ik_med_ms": 1014.9215,
          "plan_med_ms": 286.01050599999996,
          "total_wall_med_ms": 1586.0015275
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
        "build": 8310.622851999999,
        "ik": 59768.248,
        "plan": 37205.49700200001
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "edgegraspnet-curobo-v2-fast-1451-full-pc",
        "method_name": "EdgeGraspNet + curobo_v2_fast (1451-sph)",
        "track": "joint_grasp_motion",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Haojie Huang",
          "Dian Wang",
          "Xupeng Zhu",
          "Robin Walters",
          "Robert Platt"
        ],
        "affiliation": "Northeastern University (ICRA 2023, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160728",
        "repo_url": "https://github.com/HaojHuang/Edge-Grasp-Network",
        "commit_sha": "4a38e4a08a00fc61bc4d51098eb0e01c4a28cd47",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 21.8424555,
          "ik_med_ms": 0.0,
          "plan_med_ms": 864.48954,
          "total_wall_med_ms": 888.185189
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: EdgeGraspNet + 1,451-sphere cuRoboV2-Fast."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 13,
          "pct": 26.0,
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
            "count": 14,
            "pct": 26.923076923076923
          },
          "strict_cf_success": {
            "count": 13,
            "pct": 25.0
          },
          "pure_approach_ok": {
            "count": 32,
            "pct": 61.53846153846154
          },
          "pure_retrieval_ok": {
            "count": 17,
            "pct": 32.69230769230769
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
            "count": 14,
            "pct": 26.923076923076923
          },
          "grasp_contact_ok": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "retract_contact_ok": {
            "count": 22,
            "pct": 42.30769230769231
          }
        },
        "failure_buckets": {
          "success": 13,
          "physical_grasp_slip": 10,
          "retrieval_plan_fail": 5,
          "retrieval_collision": 4,
          "approach_plan_fail": 20,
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
              "count": 8,
              "pct": 36.36363636363637
            },
            "strict_cf": {
              "count": 7,
              "pct": 31.818181818181817
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 2,
              "pct": 11.11111111111111
            },
            "strict_cf": {
              "count": 2,
              "pct": 11.11111111111111
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 21.8424555,
          "ik_med_ms": 0.0,
          "plan_med_ms": 864.48954,
          "total_wall_med_ms": 888.185189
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
        "build": 1158.690852,
        "ik": 0.0,
        "plan": 72329.944438
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "edgegraspnet-curobo-v2-fast-1451-mesh",
        "method_name": "EdgeGraspNet + curobo_v2_fast (1451-sph)",
        "track": "joint_grasp_motion",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Haojie Huang",
          "Dian Wang",
          "Xupeng Zhu",
          "Robin Walters",
          "Robert Platt"
        ],
        "affiliation": "Northeastern University (ICRA 2023, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160728",
        "repo_url": "https://github.com/HaojHuang/Edge-Grasp-Network",
        "commit_sha": "4a38e4a08a00fc61bc4d51098eb0e01c4a28cd47",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 35.4728385,
          "ik_med_ms": 0.0,
          "plan_med_ms": 883.971292,
          "total_wall_med_ms": 944.627835
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: EdgeGraspNet + 1,451-sphere cuRoboV2-Fast."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 17,
          "pct": 34.0,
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
            "count": 17,
            "pct": 32.69230769230769
          },
          "strict_cf_success": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "pure_approach_ok": {
            "count": 35,
            "pct": 67.3076923076923
          },
          "pure_retrieval_ok": {
            "count": 19,
            "pct": 36.53846153846154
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
            "count": 16,
            "pct": 30.76923076923077
          },
          "grasp_contact_ok": {
            "count": 30,
            "pct": 57.69230769230769
          },
          "retract_contact_ok": {
            "count": 26,
            "pct": 50.0
          }
        },
        "failure_buckets": {
          "success": 15,
          "physical_grasp_slip": 8,
          "retrieval_plan_fail": 8,
          "retrieval_collision": 4,
          "approach_plan_fail": 17,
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
              "count": 8,
              "pct": 36.36363636363637
            },
            "strict_cf": {
              "count": 7,
              "pct": 31.818181818181817
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 4,
              "pct": 22.22222222222222
            },
            "strict_cf": {
              "count": 3,
              "pct": 16.666666666666668
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 35.4728385,
          "ik_med_ms": 0.0,
          "plan_med_ms": 883.971292,
          "total_wall_med_ms": 944.627835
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
        "build": 1904.1132750000002,
        "ik": 0.0,
        "plan": 46198.705289000005
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "edgegraspnet-curobo-v2-fast-1451-partial-pc",
        "method_name": "EdgeGraspNet + curobo_v2_fast (1451-sph)",
        "track": "joint_grasp_motion",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Haojie Huang",
          "Dian Wang",
          "Xupeng Zhu",
          "Robin Walters",
          "Robert Platt"
        ],
        "affiliation": "Northeastern University (ICRA 2023, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160728",
        "repo_url": "https://github.com/HaojHuang/Edge-Grasp-Network",
        "commit_sha": "4a38e4a08a00fc61bc4d51098eb0e01c4a28cd47",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 129.314065,
          "ik_med_ms": 0.0,
          "plan_med_ms": 883.060249,
          "total_wall_med_ms": 1036.9612345
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: EdgeGraspNet + 1,451-sphere cuRoboV2-Fast."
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
            "count": 16,
            "pct": 30.76923076923077
          },
          "strict_cf_success": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "pure_approach_ok": {
            "count": 45,
            "pct": 86.53846153846153
          },
          "pure_retrieval_ok": {
            "count": 29,
            "pct": 55.76923076923077
          },
          "app_gt_mesh_col": {
            "count": 2,
            "pct": 3.8461538461538463
          },
          "ret_gt_mesh_col": {
            "count": 18,
            "pct": 34.61538461538461
          },
          "official_zxe": {
            "count": 16,
            "pct": 30.76923076923077
          },
          "grasp_contact_ok": {
            "count": 41,
            "pct": 78.84615384615384
          },
          "retract_contact_ok": {
            "count": 39,
            "pct": 75.0
          }
        },
        "failure_buckets": {
          "success": 9,
          "physical_grasp_slip": 3,
          "retrieval_plan_fail": 15,
          "retrieval_collision": 16,
          "approach_plan_fail": 7,
          "approach_collision": 2,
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
              "count": 3,
              "pct": 37.5
            },
            "strict_cf": {
              "count": 1,
              "pct": 12.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 6,
              "pct": 27.272727272727273
            },
            "strict_cf": {
              "count": 6,
              "pct": 27.272727272727273
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 4,
              "pct": 22.22222222222222
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 129.314065,
          "ik_med_ms": 0.0,
          "plan_med_ms": 883.060249,
          "total_wall_med_ms": 1036.9612345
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
        "build": 7602.149594000004,
        "ik": 0.0,
        "plan": 112464.476001
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "edgegraspnet-vamp-rrtc-full-pc",
        "method_name": "EdgeGraspNet + VAMP RRT-Connect",
        "track": "joint_grasp_motion",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "subprocess",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Haojie Huang",
          "Dian Wang",
          "Xupeng Zhu",
          "Robin Walters",
          "Robert Platt"
        ],
        "affiliation": "Northeastern University (ICRA 2023, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160728",
        "repo_url": "https://github.com/HaojHuang/Edge-Grasp-Network",
        "commit_sha": "4a38e4a08a00fc61bc4d51098eb0e01c4a28cd47",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 100.35552,
          "ik_med_ms": 913.992,
          "plan_med_ms": 111.881325,
          "total_wall_med_ms": 1147.3040015000001
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: EdgeGraspNet + SIMD VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 14,
          "pct": 28.0,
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
            "count": 15,
            "pct": 28.846153846153847
          },
          "strict_cf_success": {
            "count": 11,
            "pct": 21.153846153846153
          },
          "pure_approach_ok": {
            "count": 42,
            "pct": 80.76923076923077
          },
          "pure_retrieval_ok": {
            "count": 18,
            "pct": 34.61538461538461
          },
          "app_gt_mesh_col": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "ret_gt_mesh_col": {
            "count": 5,
            "pct": 9.615384615384615
          },
          "official_zxe": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "grasp_contact_ok": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "retract_contact_ok": {
            "count": 29,
            "pct": 55.76923076923077
          }
        },
        "failure_buckets": {
          "success": 11,
          "physical_grasp_slip": 7,
          "retrieval_plan_fail": 12,
          "retrieval_collision": 5,
          "approach_plan_fail": 10,
          "approach_collision": 7,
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
              "count": 3,
              "pct": 16.666666666666668
            },
            "strict_cf": {
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 100.35552,
          "ik_med_ms": 913.992,
          "plan_med_ms": 111.881325,
          "total_wall_med_ms": 1147.3040015000001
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
        "build": 5262.858640000001,
        "ik": 48482.368,
        "plan": 6475.559535000001
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "edgegraspnet-vamp-rrtc-mesh",
        "method_name": "EdgeGraspNet + VAMP RRT-Connect",
        "track": "joint_grasp_motion",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "subprocess",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Haojie Huang",
          "Dian Wang",
          "Xupeng Zhu",
          "Robin Walters",
          "Robert Platt"
        ],
        "affiliation": "Northeastern University (ICRA 2023, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160728",
        "repo_url": "https://github.com/HaojHuang/Edge-Grasp-Network",
        "commit_sha": "4a38e4a08a00fc61bc4d51098eb0e01c4a28cd47",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 273.8894715,
          "ik_med_ms": 1161.5675,
          "plan_med_ms": 237.243129,
          "total_wall_med_ms": 1644.3321744999998
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: EdgeGraspNet + SIMD VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 21,
          "pct": 42.0,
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
            "count": 22,
            "pct": 42.30769230769231
          },
          "strict_cf_success": {
            "count": 11,
            "pct": 21.153846153846153
          },
          "pure_approach_ok": {
            "count": 46,
            "pct": 88.46153846153847
          },
          "pure_retrieval_ok": {
            "count": 23,
            "pct": 44.23076923076923
          },
          "app_gt_mesh_col": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "ret_gt_mesh_col": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "official_zxe": {
            "count": 18,
            "pct": 34.61538461538461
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
          "success": 11,
          "physical_grasp_slip": 8,
          "retrieval_plan_fail": 13,
          "retrieval_collision": 8,
          "approach_plan_fail": 6,
          "approach_collision": 6,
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
              "count": 10,
              "pct": 45.45454545454545
            },
            "strict_cf": {
              "count": 5,
              "pct": 22.727272727272727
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
          "build_med_ms": 273.8894715,
          "ik_med_ms": 1161.5675,
          "plan_med_ms": 237.243129,
          "total_wall_med_ms": 1644.3321744999998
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
        "build": 14781.419507000004,
        "ik": 65473.52499999999,
        "plan": 15749.369784
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "edgegraspnet-vamp-rrtc-partial-pc",
        "method_name": "EdgeGraspNet + VAMP RRT-Connect",
        "track": "joint_grasp_motion",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "subprocess",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Haojie Huang",
          "Dian Wang",
          "Xupeng Zhu",
          "Robin Walters",
          "Robert Platt"
        ],
        "affiliation": "Northeastern University (ICRA 2023, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160728",
        "repo_url": "https://github.com/HaojHuang/Edge-Grasp-Network",
        "commit_sha": "4a38e4a08a00fc61bc4d51098eb0e01c4a28cd47",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 128.602661,
          "ik_med_ms": 606.219,
          "plan_med_ms": 55.9776335,
          "total_wall_med_ms": 819.276981
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: EdgeGraspNet + SIMD VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 18,
          "pct": 36.0,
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
            "count": 19,
            "pct": 36.53846153846154
          },
          "strict_cf_success": {
            "count": 10,
            "pct": 19.23076923076923
          },
          "pure_approach_ok": {
            "count": 43,
            "pct": 82.6923076923077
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
            "count": 17,
            "pct": 32.69230769230769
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
          "success": 10,
          "physical_grasp_slip": 7,
          "retrieval_plan_fail": 8,
          "retrieval_collision": 15,
          "approach_plan_fail": 9,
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
              "count": 3,
              "pct": 37.5
            },
            "strict_cf": {
              "count": 2,
              "pct": 25.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 10,
              "pct": 45.45454545454545
            },
            "strict_cf": {
              "count": 6,
              "pct": 27.272727272727273
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 4,
              "pct": 22.22222222222222
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 128.602661,
          "ik_med_ms": 606.219,
          "plan_med_ms": 55.9776335,
          "total_wall_med_ms": 819.276981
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
        "build": 7673.764199999998,
        "ik": 32172.497999999992,
        "plan": 3164.6015930000012
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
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
        "compute_device": "gpu",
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
        "affiliation": "NVIDIA Research (ICRA 2026, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA57385.2026.11696426",
        "repo_url": "https://github.com/NVlabs/GraspGen",
        "commit_sha": "2dd8852e1be60f5f9d277fafcc621835cdf59110",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 22.869965,
          "ik_med_ms": 0.0,
          "plan_med_ms": 881.5866960000001,
          "total_wall_med_ms": 906.7529145
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: GraspGen + 1,451-sphere cuRoboV2-Fast."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 20,
          "pct": 40.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 14,
          "pct": 29.166666666666668,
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
            "count": 16,
            "pct": 30.76923076923077
          },
          "pure_approach_ok": {
            "count": 37,
            "pct": 71.15384615384616
          },
          "pure_retrieval_ok": {
            "count": 23,
            "pct": 44.23076923076923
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
            "count": 19,
            "pct": 36.53846153846154
          },
          "grasp_contact_ok": {
            "count": 32,
            "pct": 61.53846153846154
          },
          "retract_contact_ok": {
            "count": 28,
            "pct": 53.84615384615385
          }
        },
        "failure_buckets": {
          "success": 16,
          "physical_grasp_slip": 8,
          "retrieval_plan_fail": 7,
          "retrieval_collision": 6,
          "approach_plan_fail": 15,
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
              "count": 3,
              "pct": 16.666666666666668
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 22.869965,
          "ik_med_ms": 0.0,
          "plan_med_ms": 881.5866960000001,
          "total_wall_med_ms": 906.7529145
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
        "build": 1190.9820150000003,
        "ik": 0.0,
        "plan": 74128.89554699998
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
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
        "compute_device": "gpu",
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
        "affiliation": "NVIDIA Research (ICRA 2026, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA57385.2026.11696426",
        "repo_url": "https://github.com/NVlabs/GraspGen",
        "commit_sha": "2dd8852e1be60f5f9d277fafcc621835cdf59110",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 34.700565499999996,
          "ik_med_ms": 0.0,
          "plan_med_ms": 961.2883425,
          "total_wall_med_ms": 1000.5012345
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: GraspGen + 1,451-sphere cuRoboV2-Fast."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 13,
          "pct": 26.0,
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
            "count": 13,
            "pct": 25.0
          },
          "strict_cf_success": {
            "count": 10,
            "pct": 19.23076923076923
          },
          "pure_approach_ok": {
            "count": 35,
            "pct": 67.3076923076923
          },
          "pure_retrieval_ok": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "app_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "ret_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "official_zxe": {
            "count": 11,
            "pct": 21.153846153846153
          },
          "grasp_contact_ok": {
            "count": 24,
            "pct": 46.15384615384615
          },
          "retract_contact_ok": {
            "count": 23,
            "pct": 44.23076923076923
          }
        },
        "failure_buckets": {
          "success": 10,
          "physical_grasp_slip": 12,
          "retrieval_plan_fail": 9,
          "retrieval_collision": 3,
          "approach_plan_fail": 17,
          "approach_collision": 1,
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
              "count": 3,
              "pct": 13.636363636363637
            },
            "strict_cf": {
              "count": 2,
              "pct": 9.090909090909092
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 5,
              "pct": 27.77777777777778
            },
            "strict_cf": {
              "count": 3,
              "pct": 16.666666666666668
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 34.700565499999996,
          "ik_med_ms": 0.0,
          "plan_med_ms": 961.2883425,
          "total_wall_med_ms": 1000.5012345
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
        "build": 1885.0330119999996,
        "ik": 0.0,
        "plan": 49809.163333
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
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
        "compute_device": "gpu",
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
        "affiliation": "NVIDIA Research (ICRA 2026, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA57385.2026.11696426",
        "repo_url": "https://github.com/NVlabs/GraspGen",
        "commit_sha": "2dd8852e1be60f5f9d277fafcc621835cdf59110",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 125.4464295,
          "ik_med_ms": 0.0,
          "plan_med_ms": 920.0265405,
          "total_wall_med_ms": 1067.7023395
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: GraspGen + 1,451-sphere cuRoboV2-Fast."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 14,
          "pct": 28.0,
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
            "count": 14,
            "pct": 26.923076923076923
          },
          "strict_cf_success": {
            "count": 8,
            "pct": 15.384615384615385
          },
          "pure_approach_ok": {
            "count": 50,
            "pct": 96.15384615384616
          },
          "pure_retrieval_ok": {
            "count": 32,
            "pct": 61.53846153846154
          },
          "app_gt_mesh_col": {
            "count": 2,
            "pct": 3.8461538461538463
          },
          "ret_gt_mesh_col": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "official_zxe": {
            "count": 13,
            "pct": 25.0
          },
          "grasp_contact_ok": {
            "count": 34,
            "pct": 65.38461538461539
          },
          "retract_contact_ok": {
            "count": 32,
            "pct": 61.53846153846154
          }
        },
        "failure_buckets": {
          "success": 8,
          "physical_grasp_slip": 6,
          "retrieval_plan_fail": 13,
          "retrieval_collision": 21,
          "approach_plan_fail": 2,
          "approach_collision": 2,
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
              "count": 2,
              "pct": 11.11111111111111
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 125.4464295,
          "ik_med_ms": 0.0,
          "plan_med_ms": 920.0265405,
          "total_wall_med_ms": 1067.7023395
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
        "build": 7315.143567999999,
        "ik": 0.0,
        "plan": 55010.740024
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "graspgen-vamp-rrtc-full-pc",
        "method_name": "GraspGen + VAMP RRT-Connect",
        "track": "joint_grasp_motion",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "subprocess",
        "compute_device": "gpu",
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
        "affiliation": "NVIDIA Research (ICRA 2026, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA57385.2026.11696426",
        "repo_url": "https://github.com/NVlabs/GraspGen",
        "commit_sha": "2dd8852e1be60f5f9d277fafcc621835cdf59110",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 99.765503,
          "ik_med_ms": 962.7570000000001,
          "plan_med_ms": 133.942687,
          "total_wall_med_ms": 1193.8882749999998
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: GraspGen + SIMD VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 21,
          "pct": 42.0,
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
            "count": 22,
            "pct": 42.30769230769231
          },
          "strict_cf_success": {
            "count": 13,
            "pct": 25.0
          },
          "pure_approach_ok": {
            "count": 37,
            "pct": 71.15384615384616
          },
          "pure_retrieval_ok": {
            "count": 23,
            "pct": 44.23076923076923
          },
          "app_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "ret_gt_mesh_col": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "official_zxe": {
            "count": 19,
            "pct": 36.53846153846154
          },
          "grasp_contact_ok": {
            "count": 32,
            "pct": 61.53846153846154
          },
          "retract_contact_ok": {
            "count": 31,
            "pct": 59.61538461538461
          }
        },
        "failure_buckets": {
          "success": 13,
          "physical_grasp_slip": 4,
          "retrieval_plan_fail": 9,
          "retrieval_collision": 10,
          "approach_plan_fail": 15,
          "approach_collision": 1,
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
              "count": 11,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 7,
              "pct": 31.818181818181817
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 6,
              "pct": 33.333333333333336
            },
            "strict_cf": {
              "count": 2,
              "pct": 11.11111111111111
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 99.765503,
          "ik_med_ms": 962.7570000000001,
          "plan_med_ms": 133.942687,
          "total_wall_med_ms": 1193.8882749999998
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
        "build": 5081.220602999999,
        "ik": 50117.56300000001,
        "plan": 7627.116485000001
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "graspgen-vamp-rrtc-mesh",
        "method_name": "GraspGen + VAMP RRT-Connect",
        "track": "joint_grasp_motion",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "subprocess",
        "compute_device": "gpu",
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
        "affiliation": "NVIDIA Research (ICRA 2026, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA57385.2026.11696426",
        "repo_url": "https://github.com/NVlabs/GraspGen",
        "commit_sha": "2dd8852e1be60f5f9d277fafcc621835cdf59110",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 237.99094200000002,
          "ik_med_ms": 1230.285,
          "plan_med_ms": 236.63123050000002,
          "total_wall_med_ms": 1757.9833055
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: GraspGen + SIMD VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 17,
          "pct": 34.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 13,
          "pct": 27.083333333333332,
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
            "count": 14,
            "pct": 26.923076923076923
          },
          "pure_approach_ok": {
            "count": 38,
            "pct": 73.07692307692308
          },
          "pure_retrieval_ok": {
            "count": 19,
            "pct": 36.53846153846154
          },
          "app_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "ret_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "official_zxe": {
            "count": 17,
            "pct": 32.69230769230769
          },
          "grasp_contact_ok": {
            "count": 32,
            "pct": 61.53846153846154
          },
          "retract_contact_ok": {
            "count": 32,
            "pct": 61.53846153846154
          }
        },
        "failure_buckets": {
          "success": 14,
          "physical_grasp_slip": 4,
          "retrieval_plan_fail": 13,
          "retrieval_collision": 4,
          "approach_plan_fail": 14,
          "approach_collision": 3,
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
              "count": 2,
              "pct": 25.0
            },
            "strict_cf": {
              "count": 1,
              "pct": 12.5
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
          "build_med_ms": 237.99094200000002,
          "ik_med_ms": 1230.285,
          "plan_med_ms": 236.63123050000002,
          "total_wall_med_ms": 1757.9833055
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
        "build": 13695.205387,
        "ik": 68512.88299999999,
        "plan": 17367.921009999995
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "graspgen-vamp-rrtc-partial-pc",
        "method_name": "GraspGen + VAMP RRT-Connect",
        "track": "joint_grasp_motion",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "subprocess",
        "compute_device": "gpu",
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
        "affiliation": "NVIDIA Research (ICRA 2026, locked OMPL RRT-Connect Track B)",
        "paper_url": "https://doi.org/10.1109/ICRA57385.2026.11696426",
        "repo_url": "https://github.com/NVlabs/GraspGen",
        "commit_sha": "2dd8852e1be60f5f9d277fafcc621835cdf59110",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 124.276568,
          "ik_med_ms": 766.7864999999999,
          "plan_med_ms": 101.19731250000001,
          "total_wall_med_ms": 1026.6321005
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: GraspGen + SIMD VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 22,
          "pct": 44.0,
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
            "count": 22,
            "pct": 42.30769230769231
          },
          "strict_cf_success": {
            "count": 11,
            "pct": 21.153846153846153
          },
          "pure_approach_ok": {
            "count": 42,
            "pct": 80.76923076923077
          },
          "pure_retrieval_ok": {
            "count": 30,
            "pct": 57.69230769230769
          },
          "app_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "ret_gt_mesh_col": {
            "count": 18,
            "pct": 34.61538461538461
          },
          "official_zxe": {
            "count": 18,
            "pct": 34.61538461538461
          },
          "grasp_contact_ok": {
            "count": 35,
            "pct": 67.3076923076923
          },
          "retract_contact_ok": {
            "count": 34,
            "pct": 65.38461538461539
          }
        },
        "failure_buckets": {
          "success": 11,
          "physical_grasp_slip": 3,
          "retrieval_plan_fail": 9,
          "retrieval_collision": 18,
          "approach_plan_fail": 10,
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
              "count": 10,
              "pct": 45.45454545454545
            },
            "strict_cf": {
              "count": 6,
              "pct": 27.272727272727273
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
          "build_med_ms": 124.276568,
          "ik_med_ms": 766.7864999999999,
          "plan_med_ms": 101.19731250000001,
          "total_wall_med_ms": 1026.6321005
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
        "build": 7498.785892000001,
        "ik": 39387.37,
        "plan": 5977.850066000002
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "m2t2-vamp-rrtc-full-pc",
        "method_name": "M2T2 + VAMP RRT-Connect",
        "track": "joint_grasp_motion",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "subprocess",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Wentao Yuan",
          "Adithyavairavan Murali",
          "Arsalan Mousavian",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research / University of Washington (CoRL 2023, Track B)",
        "paper_url": "https://proceedings.mlr.press/v229/yuan23a.html",
        "repo_url": "https://github.com/NVlabs/M2T2",
        "commit_sha": "be2e5f6feae2f961615ab0f7b643f0f98b0c3a50",
        "source_ref": "refs/heads/master",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 88.86347900000001,
          "ik_med_ms": 435.99850000000004,
          "plan_med_ms": 610.9837515,
          "total_wall_med_ms": 1226.354495
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: M2T2 + SIMD VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 14,
          "pct": 28.0,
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
            "count": 14,
            "pct": 26.923076923076923
          },
          "strict_cf_success": {
            "count": 8,
            "pct": 15.384615384615385
          },
          "pure_approach_ok": {
            "count": 33,
            "pct": 63.46153846153846
          },
          "pure_retrieval_ok": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "app_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "ret_gt_mesh_col": {
            "count": 5,
            "pct": 9.615384615384615
          },
          "official_zxe": {
            "count": 12,
            "pct": 23.076923076923077
          },
          "grasp_contact_ok": {
            "count": 27,
            "pct": 51.92307692307692
          },
          "retract_contact_ok": {
            "count": 26,
            "pct": 50.0
          }
        },
        "failure_buckets": {
          "success": 8,
          "physical_grasp_slip": 6,
          "retrieval_plan_fail": 11,
          "retrieval_collision": 5,
          "approach_plan_fail": 19,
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
              "count": 3,
              "pct": 37.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 3,
              "pct": 13.636363636363637
            },
            "strict_cf": {
              "count": 2,
              "pct": 9.090909090909092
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
          "build_med_ms": 88.86347900000001,
          "ik_med_ms": 435.99850000000004,
          "plan_med_ms": 610.9837515,
          "total_wall_med_ms": 1226.354495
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
        "build": 4800.389697,
        "ik": 30382.448000000008,
        "plan": 34505.956568
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "m2t2-vamp-rrtc-mesh",
        "method_name": "M2T2 + VAMP RRT-Connect",
        "track": "joint_grasp_motion",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "subprocess",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Wentao Yuan",
          "Adithyavairavan Murali",
          "Arsalan Mousavian",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research / University of Washington (CoRL 2023, Track B)",
        "paper_url": "https://proceedings.mlr.press/v229/yuan23a.html",
        "repo_url": "https://github.com/NVlabs/M2T2",
        "commit_sha": "be2e5f6feae2f961615ab0f7b643f0f98b0c3a50",
        "source_ref": "refs/heads/master",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 223.7919425,
          "ik_med_ms": 976.825,
          "plan_med_ms": 749.049657,
          "total_wall_med_ms": 1820.880531
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: M2T2 + SIMD VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 13,
          "pct": 26.0,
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
            "count": 14,
            "pct": 26.923076923076923
          },
          "strict_cf_success": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "pure_approach_ok": {
            "count": 32,
            "pct": 61.53846153846154
          },
          "pure_retrieval_ok": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "app_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "ret_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "official_zxe": {
            "count": 12,
            "pct": 23.076923076923077
          },
          "grasp_contact_ok": {
            "count": 28,
            "pct": 53.84615384615385
          },
          "retract_contact_ok": {
            "count": 26,
            "pct": 50.0
          }
        },
        "failure_buckets": {
          "success": 9,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 9,
          "retrieval_collision": 5,
          "approach_plan_fail": 20,
          "approach_collision": 4,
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
              "count": 7,
              "pct": 87.5
            },
            "strict_cf": {
              "count": 6,
              "pct": 75.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 3,
              "pct": 13.636363636363637
            },
            "strict_cf": {
              "count": 2,
              "pct": 9.090909090909092
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 3,
              "pct": 16.666666666666668
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 223.7919425,
          "ik_med_ms": 976.825,
          "plan_med_ms": 749.049657,
          "total_wall_med_ms": 1820.880531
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
        "build": 12572.525246999998,
        "ik": 51463.179999999986,
        "plan": 61711.748665
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "m2t2-vamp-rrtc-partial-pc",
        "method_name": "M2T2 + VAMP RRT-Connect",
        "track": "joint_grasp_motion",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "subprocess",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Wentao Yuan",
          "Adithyavairavan Murali",
          "Arsalan Mousavian",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research / University of Washington (CoRL 2023, Track B)",
        "paper_url": "https://proceedings.mlr.press/v229/yuan23a.html",
        "repo_url": "https://github.com/NVlabs/M2T2",
        "commit_sha": "be2e5f6feae2f961615ab0f7b643f0f98b0c3a50",
        "source_ref": "refs/heads/master",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 134.7710055,
          "ik_med_ms": 548.8025,
          "plan_med_ms": 448.0553995,
          "total_wall_med_ms": 1326.8174505
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: M2T2 + SIMD VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 14,
          "pct": 28.0,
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
            "count": 15,
            "pct": 28.846153846153847
          },
          "strict_cf_success": {
            "count": 10,
            "pct": 19.23076923076923
          },
          "pure_approach_ok": {
            "count": 28,
            "pct": 53.84615384615385
          },
          "pure_retrieval_ok": {
            "count": 20,
            "pct": 38.46153846153846
          },
          "app_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "ret_gt_mesh_col": {
            "count": 8,
            "pct": 15.384615384615385
          },
          "official_zxe": {
            "count": 12,
            "pct": 23.076923076923077
          },
          "grasp_contact_ok": {
            "count": 22,
            "pct": 42.30769230769231
          },
          "retract_contact_ok": {
            "count": 22,
            "pct": 42.30769230769231
          }
        },
        "failure_buckets": {
          "success": 10,
          "physical_grasp_slip": 3,
          "retrieval_plan_fail": 6,
          "retrieval_collision": 5,
          "approach_plan_fail": 24,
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
              "count": 5,
              "pct": 22.727272727272727
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 3,
              "pct": 16.666666666666668
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 134.7710055,
          "ik_med_ms": 548.8025,
          "plan_med_ms": 448.0553995,
          "total_wall_med_ms": 1326.8174505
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
        "build": 7669.779290999999,
        "ik": 28546.847999999994,
        "plan": 29816.919101999996
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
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
        "compute_device": "gpu",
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
        "affiliation": "NVIDIA Research (1,451-sphere conservative FR3, fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160765",
        "repo_url": "https://github.com/NVlabs/curobo",
        "commit_sha": "457b658dbb773bf0ea2215831a1946285563fd60",
        "source_ref": "refs/heads/curobov2_release",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 22.4712605,
          "ik_med_ms": 0.0,
          "plan_med_ms": 813.815998,
          "total_wall_med_ms": 841.773412
        },
        "notes": "Exclusive RTX 4090 Track A baseline: NVlabs cuRoboV2-Fast with 1,451-sphere conservative FR3."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 16,
          "pct": 32.0,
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
            "count": 17,
            "pct": 32.69230769230769
          },
          "strict_cf_success": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "pure_approach_ok": {
            "count": 35,
            "pct": 67.3076923076923
          },
          "pure_retrieval_ok": {
            "count": 19,
            "pct": 36.53846153846154
          },
          "app_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "ret_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "official_zxe": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "grasp_contact_ok": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "retract_contact_ok": {
            "count": 31,
            "pct": 59.61538461538461
          }
        },
        "failure_buckets": {
          "success": 14,
          "physical_grasp_slip": 3,
          "retrieval_plan_fail": 13,
          "retrieval_collision": 4,
          "approach_plan_fail": 17,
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
              "count": 1,
              "pct": 5.555555555555555
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 22.4712605,
          "ik_med_ms": 0.0,
          "plan_med_ms": 813.815998,
          "total_wall_med_ms": 841.773412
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
        "build": 1186.47618,
        "ik": 0.0,
        "plan": 90435.26052599998
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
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
        "compute_device": "gpu",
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
        "affiliation": "NVIDIA Research (1,451-sphere conservative FR3, fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160765",
        "repo_url": "https://github.com/NVlabs/curobo",
        "commit_sha": "457b658dbb773bf0ea2215831a1946285563fd60",
        "source_ref": "refs/heads/curobov2_release",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 34.643045,
          "ik_med_ms": 0.0,
          "plan_med_ms": 810.4330640000001,
          "total_wall_med_ms": 845.5475349999999
        },
        "notes": "Exclusive RTX 4090 Track A baseline: NVlabs cuRoboV2-Fast with 1,451-sphere conservative FR3."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 18,
          "pct": 36.0,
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
            "count": 18,
            "pct": 34.61538461538461
          },
          "strict_cf_success": {
            "count": 16,
            "pct": 30.76923076923077
          },
          "pure_approach_ok": {
            "count": 32,
            "pct": 61.53846153846154
          },
          "pure_retrieval_ok": {
            "count": 19,
            "pct": 36.53846153846154
          },
          "app_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "ret_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "official_zxe": {
            "count": 16,
            "pct": 30.76923076923077
          },
          "grasp_contact_ok": {
            "count": 27,
            "pct": 51.92307692307692
          },
          "retract_contact_ok": {
            "count": 28,
            "pct": 53.84615384615385
          }
        },
        "failure_buckets": {
          "success": 16,
          "physical_grasp_slip": 4,
          "retrieval_plan_fail": 9,
          "retrieval_collision": 3,
          "approach_plan_fail": 20,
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
              "count": 10,
              "pct": 45.45454545454545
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
          "build_med_ms": 34.643045,
          "ik_med_ms": 0.0,
          "plan_med_ms": 810.4330640000001,
          "total_wall_med_ms": 845.5475349999999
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
        "build": 1811.2052210000002,
        "ik": 0.0,
        "plan": 66570.56397799999
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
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
        "compute_device": "gpu",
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
        "affiliation": "NVIDIA Research (1,451-sphere conservative FR3, fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160765",
        "repo_url": "https://github.com/NVlabs/curobo",
        "commit_sha": "457b658dbb773bf0ea2215831a1946285563fd60",
        "source_ref": "refs/heads/curobov2_release",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 123.6508065,
          "ik_med_ms": 0.0,
          "plan_med_ms": 905.151793,
          "total_wall_med_ms": 1030.9761635
        },
        "notes": "Exclusive RTX 4090 Track A baseline: NVlabs cuRoboV2-Fast with 1,451-sphere conservative FR3."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 14,
          "pct": 28.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 7,
          "pct": 14.583333333333334,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "strict_cf_success": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "pure_approach_ok": {
            "count": 47,
            "pct": 90.38461538461539
          },
          "pure_retrieval_ok": {
            "count": 26,
            "pct": 50.0
          },
          "app_gt_mesh_col": {
            "count": 2,
            "pct": 3.8461538461538463
          },
          "ret_gt_mesh_col": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "official_zxe": {
            "count": 12,
            "pct": 23.076923076923077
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
          "success": 7,
          "physical_grasp_slip": 4,
          "retrieval_plan_fail": 17,
          "retrieval_collision": 17,
          "approach_plan_fail": 5,
          "approach_collision": 2,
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
              "count": 3,
              "pct": 37.5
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
              "count": 3,
              "pct": 16.666666666666668
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 123.6508065,
          "ik_med_ms": 0.0,
          "plan_med_ms": 905.151793,
          "total_wall_med_ms": 1030.9761635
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
        "build": 7823.1857979999995,
        "ik": 0.0,
        "plan": 139194.89686699997
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "curobo-v2-fast-61-full-pc",
        "method_name": "curobo_v2_fast (61-sph FR3)",
        "track": "motion_planning",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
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
        "affiliation": "NVIDIA Research (default 61-sphere FR3, fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160765",
        "repo_url": "https://github.com/NVlabs/curobo",
        "commit_sha": "457b658dbb773bf0ea2215831a1946285563fd60",
        "source_ref": "refs/heads/curobov2_release",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 25.014099,
          "ik_med_ms": 0.0,
          "plan_med_ms": 176.24829599999998,
          "total_wall_med_ms": 199.726778
        },
        "notes": "Exclusive RTX 4090 Track A baseline: NVlabs cuRoboV2-Fast with default 61-sphere FR3."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 22,
          "pct": 44.0,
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
            "count": 23,
            "pct": 44.23076923076923
          },
          "strict_cf_success": {
            "count": 9,
            "pct": 17.307692307692307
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
            "count": 11,
            "pct": 21.153846153846153
          },
          "official_zxe": {
            "count": 22,
            "pct": 42.30769230769231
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
          "success": 9,
          "physical_grasp_slip": 9,
          "retrieval_plan_fail": 12,
          "retrieval_collision": 9,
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
              "count": 4,
              "pct": 50.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 9,
              "pct": 40.90909090909091
            },
            "strict_cf": {
              "count": 4,
              "pct": 18.181818181818183
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 7,
              "pct": 38.888888888888886
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 25.014099,
          "ik_med_ms": 0.0,
          "plan_med_ms": 176.24829599999998,
          "total_wall_med_ms": 199.726778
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
        "build": 1438.83743,
        "ik": 0.0,
        "plan": 15107.565562000005
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "curobo-v2-fast-61-mesh",
        "method_name": "curobo_v2_fast (61-sph FR3)",
        "track": "motion_planning",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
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
        "affiliation": "NVIDIA Research (default 61-sphere FR3, fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160765",
        "repo_url": "https://github.com/NVlabs/curobo",
        "commit_sha": "457b658dbb773bf0ea2215831a1946285563fd60",
        "source_ref": "refs/heads/curobov2_release",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 42.4987865,
          "ik_med_ms": 0.0,
          "plan_med_ms": 184.94852400000002,
          "total_wall_med_ms": 233.5450515
        },
        "notes": "Exclusive RTX 4090 Track A baseline: NVlabs cuRoboV2-Fast with default 61-sphere FR3."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 22,
          "pct": 44.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 13,
          "pct": 27.083333333333332,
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
            "count": 14,
            "pct": 26.923076923076923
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
            "count": 9,
            "pct": 17.307692307692307
          },
          "ret_gt_mesh_col": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "official_zxe": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "grasp_contact_ok": {
            "count": 41,
            "pct": 78.84615384615384
          },
          "retract_contact_ok": {
            "count": 40,
            "pct": 76.92307692307692
          }
        },
        "failure_buckets": {
          "success": 14,
          "physical_grasp_slip": 7,
          "retrieval_plan_fail": 12,
          "retrieval_collision": 8,
          "approach_plan_fail": 2,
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
          "build_med_ms": 42.4987865,
          "ik_med_ms": 0.0,
          "plan_med_ms": 184.94852400000002,
          "total_wall_med_ms": 233.5450515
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
        "build": 2388.7689619999996,
        "ik": 0.0,
        "plan": 11215.306020999999
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "curobo-v2-fast-61-partial-pc",
        "method_name": "curobo_v2_fast (61-sph FR3)",
        "track": "motion_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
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
        "affiliation": "NVIDIA Research (default 61-sphere FR3, fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/ICRA48891.2023.10160765",
        "repo_url": "https://github.com/NVlabs/curobo",
        "commit_sha": "457b658dbb773bf0ea2215831a1946285563fd60",
        "source_ref": "refs/heads/curobov2_release",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 86.925689,
          "ik_med_ms": 0.0,
          "plan_med_ms": 153.720759,
          "total_wall_med_ms": 258.9156795
        },
        "notes": "Exclusive RTX 4090 Track A baseline: NVlabs cuRoboV2-Fast with default 61-sphere FR3."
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
            "count": 52,
            "pct": 100.0
          },
          "pure_retrieval_ok": {
            "count": 40,
            "pct": 76.92307692307692
          },
          "app_gt_mesh_col": {
            "count": 8,
            "pct": 15.384615384615385
          },
          "ret_gt_mesh_col": {
            "count": 23,
            "pct": 44.23076923076923
          },
          "official_zxe": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "grasp_contact_ok": {
            "count": 41,
            "pct": 78.84615384615384
          },
          "retract_contact_ok": {
            "count": 40,
            "pct": 76.92307692307692
          }
        },
        "failure_buckets": {
          "success": 12,
          "physical_grasp_slip": 7,
          "retrieval_plan_fail": 6,
          "retrieval_collision": 19,
          "approach_plan_fail": 0,
          "approach_collision": 8,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 4,
              "pct": 100.0
            },
            "strict_cf": {
              "count": 3,
              "pct": 75.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 4,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 1,
              "pct": 12.5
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
              "count": 3,
              "pct": 16.666666666666668
            },
            "strict_cf": {
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 86.925689,
          "ik_med_ms": 0.0,
          "plan_med_ms": 153.720759,
          "total_wall_med_ms": 258.9156795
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
        "build": 5139.752624000002,
        "ik": 0.0,
        "plan": 13274.777885999998
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "mpinets-full-pc",
        "method_name": "M\u03c0Nets",
        "track": "motion_planning",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Adam Fishman",
          "Adithyavairavan Murali",
          "Clemens Eppner",
          "Bryan Peele",
          "Byron Boots",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research / University of Washington (CoRL 2022, fetchbench-protocol v2.0)",
        "paper_url": "https://proceedings.mlr.press/v205/fishman23a.html",
        "repo_url": "https://github.com/NVlabs/motion-policy-networks",
        "commit_sha": "42ff07bb95bd75f7c7752bf4300eb53698ae099d",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 9.843944,
          "ik_med_ms": 0.0,
          "plan_med_ms": 2288.819203,
          "total_wall_med_ms": 2299.9293105
        },
        "notes": "Exclusive RTX 4090 Track A neural motion planner: M\u03c0Nets (CoRL 2022) with 128-pt EE goal cloud."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 0,
            "pct": 0.0
          },
          "strict_cf_success": {
            "count": 0,
            "pct": 0.0
          },
          "pure_approach_ok": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "pure_retrieval_ok": {
            "count": 0,
            "pct": 0.0
          },
          "app_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "ret_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "official_zxe": {
            "count": 0,
            "pct": 0.0
          },
          "grasp_contact_ok": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "retract_contact_ok": {
            "count": 5,
            "pct": 9.615384615384615
          }
        },
        "failure_buckets": {
          "success": 0,
          "physical_grasp_slip": 1,
          "retrieval_plan_fail": 4,
          "retrieval_collision": 0,
          "approach_plan_fail": 43,
          "approach_collision": 4,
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
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 9.843944,
          "ik_med_ms": 0.0,
          "plan_med_ms": 2288.819203,
          "total_wall_med_ms": 2299.9293105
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
        "build": 645.212764,
        "ik": 0.0,
        "plan": 127315.55729699998
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "mpinets-mesh",
        "method_name": "M\u03c0Nets",
        "track": "motion_planning",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Adam Fishman",
          "Adithyavairavan Murali",
          "Clemens Eppner",
          "Bryan Peele",
          "Byron Boots",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research / University of Washington (CoRL 2022, fetchbench-protocol v2.0)",
        "paper_url": "https://proceedings.mlr.press/v205/fishman23a.html",
        "repo_url": "https://github.com/NVlabs/motion-policy-networks",
        "commit_sha": "42ff07bb95bd75f7c7752bf4300eb53698ae099d",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 33.695558500000004,
          "ik_med_ms": 0.0,
          "plan_med_ms": 2257.7084585000002,
          "total_wall_med_ms": 2305.8368760000003
        },
        "notes": "Exclusive RTX 4090 Track A neural motion planner: M\u03c0Nets (CoRL 2022) with 128-pt EE goal cloud."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 0,
            "pct": 0.0
          },
          "strict_cf_success": {
            "count": 0,
            "pct": 0.0
          },
          "pure_approach_ok": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "pure_retrieval_ok": {
            "count": 0,
            "pct": 0.0
          },
          "app_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "ret_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "official_zxe": {
            "count": 0,
            "pct": 0.0
          },
          "grasp_contact_ok": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "retract_contact_ok": {
            "count": 5,
            "pct": 9.615384615384615
          }
        },
        "failure_buckets": {
          "success": 0,
          "physical_grasp_slip": 2,
          "retrieval_plan_fail": 4,
          "retrieval_collision": 0,
          "approach_plan_fail": 43,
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
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 33.695558500000004,
          "ik_med_ms": 0.0,
          "plan_med_ms": 2257.7084585000002,
          "total_wall_med_ms": 2305.8368760000003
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
        "build": 2777.1467309999994,
        "ik": 0.0,
        "plan": 127534.520955
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "mpinets-partial-pc",
        "method_name": "M\u03c0Nets",
        "track": "motion_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Adam Fishman",
          "Adithyavairavan Murali",
          "Clemens Eppner",
          "Bryan Peele",
          "Byron Boots",
          "Dieter Fox"
        ],
        "affiliation": "NVIDIA Research / University of Washington (CoRL 2022, fetchbench-protocol v2.0)",
        "paper_url": "https://proceedings.mlr.press/v205/fishman23a.html",
        "repo_url": "https://github.com/NVlabs/motion-policy-networks",
        "commit_sha": "42ff07bb95bd75f7c7752bf4300eb53698ae099d",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 80.2390635,
          "ik_med_ms": 0.0,
          "plan_med_ms": 2289.6700170000004,
          "total_wall_med_ms": 2367.0581035
        },
        "notes": "Exclusive RTX 4090 Track A neural motion planner: M\u03c0Nets (CoRL 2022) with 128-pt EE goal cloud."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 0,
          "pct": 0.0,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 0,
            "pct": 0.0
          },
          "strict_cf_success": {
            "count": 0,
            "pct": 0.0
          },
          "pure_approach_ok": {
            "count": 10,
            "pct": 19.23076923076923
          },
          "pure_retrieval_ok": {
            "count": 0,
            "pct": 0.0
          },
          "app_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "ret_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "official_zxe": {
            "count": 0,
            "pct": 0.0
          },
          "grasp_contact_ok": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "retract_contact_ok": {
            "count": 6,
            "pct": 11.538461538461538
          }
        },
        "failure_buckets": {
          "success": 0,
          "physical_grasp_slip": 2,
          "retrieval_plan_fail": 4,
          "retrieval_collision": 0,
          "approach_plan_fail": 42,
          "approach_collision": 4,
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
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 0,
              "pct": 0.0
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 80.2390635,
          "ik_med_ms": 0.0,
          "plan_med_ms": 2289.6700170000004,
          "total_wall_med_ms": 2367.0581035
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
        "build": 4454.216217999999,
        "ik": 0.0,
        "plan": 131013.97573499996
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "neural-mp-full-pc",
        "method_name": "Neural MP (TTO + In-Hand)",
        "track": "motion_planning",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Murtaza Dalal",
          "Jiahui Yang",
          "Russell Mendonca",
          "Youssef Khaky",
          "Ruslan Salakhutdinov",
          "Deepak Pathak"
        ],
        "affiliation": "Carnegie Mellon University (IROS 2025, evaluated via fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/IROS60139.2025.11246908",
        "repo_url": "https://github.com/mihdalal/neuralmotionplanner",
        "commit_sha": "5b1e7095c8031b4f011806ac2a58bbe80a2292e6",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 18.627839,
          "ik_med_ms": 378.136098,
          "plan_med_ms": 1509.6350425,
          "total_wall_med_ms": 1971.6563455
        },
        "notes": "Exclusive RTX 4090 Track A neural motion planner: Neural MP (IROS 2025) with TTO + in-hand retrieval."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 35,
          "pct": 70.0,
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
            "count": 35,
            "pct": 67.3076923076923
          },
          "strict_cf_success": {
            "count": 17,
            "pct": 32.69230769230769
          },
          "pure_approach_ok": {
            "count": 52,
            "pct": 100.0
          },
          "pure_retrieval_ok": {
            "count": 52,
            "pct": 100.0
          },
          "app_gt_mesh_col": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "ret_gt_mesh_col": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "official_zxe": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "grasp_contact_ok": {
            "count": 36,
            "pct": 69.23076923076923
          },
          "retract_contact_ok": {
            "count": 36,
            "pct": 69.23076923076923
          }
        },
        "failure_buckets": {
          "success": 17,
          "physical_grasp_slip": 0,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 14,
          "approach_plan_fail": 0,
          "approach_collision": 21,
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
              "count": 3,
              "pct": 75.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 7,
              "pct": 87.5
            },
            "strict_cf": {
              "count": 5,
              "pct": 62.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 16,
              "pct": 72.72727272727273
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
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 18.627839,
          "ik_med_ms": 378.136098,
          "plan_med_ms": 1509.6350425,
          "total_wall_med_ms": 1971.6563455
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
        "build": 1462.6242119999997,
        "ik": 20431.55482,
        "plan": 81222.96795199999
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "neural-mp-mesh",
        "method_name": "Neural MP (TTO + In-Hand)",
        "track": "motion_planning",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Murtaza Dalal",
          "Jiahui Yang",
          "Russell Mendonca",
          "Youssef Khaky",
          "Ruslan Salakhutdinov",
          "Deepak Pathak"
        ],
        "affiliation": "Carnegie Mellon University (IROS 2025, evaluated via fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/IROS60139.2025.11246908",
        "repo_url": "https://github.com/mihdalal/neuralmotionplanner",
        "commit_sha": "5b1e7095c8031b4f011806ac2a58bbe80a2292e6",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 53.0019165,
          "ik_med_ms": 377.5898385,
          "plan_med_ms": 1509.943967,
          "total_wall_med_ms": 1999.680813
        },
        "notes": "Exclusive RTX 4090 Track A neural motion planner: Neural MP (IROS 2025) with TTO + in-hand retrieval."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 31,
          "pct": 62.0,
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
            "count": 31,
            "pct": 59.61538461538461
          },
          "strict_cf_success": {
            "count": 13,
            "pct": 25.0
          },
          "pure_approach_ok": {
            "count": 52,
            "pct": 100.0
          },
          "pure_retrieval_ok": {
            "count": 52,
            "pct": 100.0
          },
          "app_gt_mesh_col": {
            "count": 20,
            "pct": 38.46153846153846
          },
          "ret_gt_mesh_col": {
            "count": 35,
            "pct": 67.3076923076923
          },
          "official_zxe": {
            "count": 26,
            "pct": 50.0
          },
          "grasp_contact_ok": {
            "count": 33,
            "pct": 63.46153846153846
          },
          "retract_contact_ok": {
            "count": 33,
            "pct": 63.46153846153846
          }
        },
        "failure_buckets": {
          "success": 13,
          "physical_grasp_slip": 0,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 19,
          "approach_plan_fail": 0,
          "approach_collision": 20,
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
              "count": 3,
              "pct": 75.0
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
              "count": 15,
              "pct": 68.18181818181819
            },
            "strict_cf": {
              "count": 8,
              "pct": 36.36363636363637
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 8,
              "pct": 44.44444444444444
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 53.0019165,
          "ik_med_ms": 377.5898385,
          "plan_med_ms": 1509.943967,
          "total_wall_med_ms": 1999.680813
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
        "build": 3807.6673719999985,
        "ik": 20367.289896,
        "plan": 80978.98979700002
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "neural-mp-partial-pc",
        "method_name": "Neural MP (TTO + In-Hand)",
        "track": "motion_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "gpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Murtaza Dalal",
          "Jiahui Yang",
          "Russell Mendonca",
          "Youssef Khaky",
          "Ruslan Salakhutdinov",
          "Deepak Pathak"
        ],
        "affiliation": "Carnegie Mellon University (IROS 2025, evaluated via fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/IROS60139.2025.11246908",
        "repo_url": "https://github.com/mihdalal/neuralmotionplanner",
        "commit_sha": "5b1e7095c8031b4f011806ac2a58bbe80a2292e6",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 108.847535,
          "ik_med_ms": 377.826043,
          "plan_med_ms": 1612.067305,
          "total_wall_med_ms": 2184.190288
        },
        "notes": "Exclusive RTX 4090 Track A neural motion planner: Neural MP (IROS 2025) with TTO + in-hand retrieval."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 31,
          "pct": 62.0,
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
            "count": 31,
            "pct": 59.61538461538461
          },
          "strict_cf_success": {
            "count": 16,
            "pct": 30.76923076923077
          },
          "pure_approach_ok": {
            "count": 52,
            "pct": 100.0
          },
          "pure_retrieval_ok": {
            "count": 52,
            "pct": 100.0
          },
          "app_gt_mesh_col": {
            "count": 12,
            "pct": 23.076923076923077
          },
          "ret_gt_mesh_col": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "official_zxe": {
            "count": 28,
            "pct": 53.84615384615385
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
          "success": 16,
          "physical_grasp_slip": 2,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 22,
          "approach_plan_fail": 0,
          "approach_collision": 12,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 4,
              "pct": 100.0
            },
            "strict_cf": {
              "count": 3,
              "pct": 75.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 7,
              "pct": 87.5
            },
            "strict_cf": {
              "count": 6,
              "pct": 75.0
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
              "count": 10,
              "pct": 55.55555555555556
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 108.847535,
          "ik_med_ms": 377.826043,
          "plan_med_ms": 1612.067305,
          "total_wall_med_ms": 2184.190288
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
        "build": 7036.441891999997,
        "ik": 20700.275723999996,
        "plan": 85920.30516799999
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "ompl-bitstar-full-pc",
        "method_name": "OMPL BIT*",
        "track": "motion_planning",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "cpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Jonathan D. Gammell",
          "Timothy D. Barfoot",
          "Siddhartha S. Srinivasa"
        ],
        "affiliation": "University of Oxford / UTIAS / UW (evaluated via fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1177/0278364919890396",
        "repo_url": "https://github.com/ompl/ompl",
        "commit_sha": "9bf017da5118f570c5ae8260b61667d403d33021",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 83.94915,
          "ik_med_ms": 1512.1660000000002,
          "plan_med_ms": 1079.9871870000002,
          "total_wall_med_ms": 2852.373694
        },
        "notes": "Exclusive RTX 4090 Track A baseline: C++ OMPL BIT* asymptotically optimal planner."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 21,
          "pct": 42.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 14,
          "pct": 29.166666666666668,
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
            "count": 16,
            "pct": 30.76923076923077
          },
          "pure_approach_ok": {
            "count": 44,
            "pct": 84.61538461538461
          },
          "pure_retrieval_ok": {
            "count": 22,
            "pct": 42.30769230769231
          },
          "app_gt_mesh_col": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "ret_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "official_zxe": {
            "count": 20,
            "pct": 38.46153846153846
          },
          "grasp_contact_ok": {
            "count": 37,
            "pct": 71.15384615384616
          },
          "retract_contact_ok": {
            "count": 37,
            "pct": 71.15384615384616
          }
        },
        "failure_buckets": {
          "success": 16,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 12,
          "retrieval_collision": 4,
          "approach_plan_fail": 8,
          "approach_collision": 7,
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
              "count": 5,
              "pct": 62.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 12,
              "pct": 54.54545454545455
            },
            "strict_cf": {
              "count": 9,
              "pct": 40.90909090909091
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 2,
              "pct": 11.11111111111111
            },
            "strict_cf": {
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 83.94915,
          "ik_med_ms": 1512.1660000000002,
          "plan_med_ms": 1079.9871870000002,
          "total_wall_med_ms": 2852.373694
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
        "build": 5637.816502999999,
        "ik": 93598.50500000002,
        "plan": 69751.98413600001
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "ompl-bitstar-mesh",
        "method_name": "OMPL BIT*",
        "track": "motion_planning",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "cpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Jonathan D. Gammell",
          "Timothy D. Barfoot",
          "Siddhartha S. Srinivasa"
        ],
        "affiliation": "University of Oxford / UTIAS / UW (evaluated via fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1177/0278364919890396",
        "repo_url": "https://github.com/ompl/ompl",
        "commit_sha": "9bf017da5118f570c5ae8260b61667d403d33021",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 195.9153855,
          "ik_med_ms": 640.5854999999999,
          "plan_med_ms": 1019.9662185,
          "total_wall_med_ms": 2065.1439295
        },
        "notes": "Exclusive RTX 4090 Track A baseline: C++ OMPL BIT* asymptotically optimal planner."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 27,
          "pct": 54.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 24,
          "pct": 50.0,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 28,
            "pct": 53.84615384615385
          },
          "strict_cf_success": {
            "count": 26,
            "pct": 50.0
          },
          "pure_approach_ok": {
            "count": 44,
            "pct": 84.61538461538461
          },
          "pure_retrieval_ok": {
            "count": 30,
            "pct": 57.69230769230769
          },
          "app_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "ret_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "official_zxe": {
            "count": 26,
            "pct": 50.0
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
          "success": 26,
          "physical_grasp_slip": 6,
          "retrieval_plan_fail": 10,
          "retrieval_collision": 2,
          "approach_plan_fail": 8,
          "approach_collision": 0,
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
              "count": 3,
              "pct": 75.0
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
              "count": 14,
              "pct": 63.63636363636363
            },
            "strict_cf": {
              "count": 14,
              "pct": 63.63636363636363
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 5,
              "pct": 27.77777777777778
            },
            "strict_cf": {
              "count": 3,
              "pct": 16.666666666666668
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 195.9153855,
          "ik_med_ms": 640.5854999999999,
          "plan_med_ms": 1019.9662185,
          "total_wall_med_ms": 2065.1439295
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
        "build": 14164.899969,
        "ik": 34573.737000000016,
        "plan": 66722.652721
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "ompl-bitstar-partial-pc",
        "method_name": "OMPL BIT*",
        "track": "motion_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "cpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Jonathan D. Gammell",
          "Timothy D. Barfoot",
          "Siddhartha S. Srinivasa"
        ],
        "affiliation": "University of Oxford / UTIAS / UW (evaluated via fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1177/0278364919890396",
        "repo_url": "https://github.com/ompl/ompl",
        "commit_sha": "9bf017da5118f570c5ae8260b61667d403d33021",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 143.4588205,
          "ik_med_ms": 1067.627,
          "plan_med_ms": 1038.758444,
          "total_wall_med_ms": 2190.3599365
        },
        "notes": "Exclusive RTX 4090 Track A baseline: C++ OMPL BIT* asymptotically optimal planner."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 25,
          "pct": 50.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 14,
          "pct": 29.166666666666668,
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
            "count": 15,
            "pct": 28.846153846153847
          },
          "pure_approach_ok": {
            "count": 43,
            "pct": 82.6923076923077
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
            "count": 10,
            "pct": 19.23076923076923
          },
          "official_zxe": {
            "count": 23,
            "pct": 44.23076923076923
          },
          "grasp_contact_ok": {
            "count": 37,
            "pct": 71.15384615384616
          },
          "retract_contact_ok": {
            "count": 37,
            "pct": 71.15384615384616
          }
        },
        "failure_buckets": {
          "success": 15,
          "physical_grasp_slip": 4,
          "retrieval_plan_fail": 12,
          "retrieval_collision": 8,
          "approach_plan_fail": 9,
          "approach_collision": 4,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 4,
              "pct": 100.0
            },
            "strict_cf": {
              "count": 3,
              "pct": 75.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 6,
              "pct": 75.0
            },
            "strict_cf": {
              "count": 3,
              "pct": 37.5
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
          "build_med_ms": 143.4588205,
          "ik_med_ms": 1067.627,
          "plan_med_ms": 1038.758444,
          "total_wall_med_ms": 2190.3599365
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
        "build": 9112.087646999998,
        "ik": 57831.207,
        "plan": 65724.594121
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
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
        "compute_device": "cpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Ioan A. Sucan",
          "Mark Moll",
          "Lydia E. Kavraki"
        ],
        "affiliation": "Rice University (evaluated via fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/MRA.2012.2205651",
        "repo_url": "https://github.com/ompl/ompl",
        "commit_sha": "9bf017da5118f570c5ae8260b61667d403d33021",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 72.3927975,
          "ik_med_ms": 1561.6565,
          "plan_med_ms": 380.23130000000003,
          "total_wall_med_ms": 2459.0477025
        },
        "notes": "Exclusive RTX 4090 Track A baseline: C++ OMPL RRT-Connect + FCL/5mm voxel."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 26,
          "pct": 52.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 14,
          "pct": 29.166666666666668,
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
            "count": 17,
            "pct": 32.69230769230769
          },
          "pure_approach_ok": {
            "count": 48,
            "pct": 92.3076923076923
          },
          "pure_retrieval_ok": {
            "count": 30,
            "pct": 57.69230769230769
          },
          "app_gt_mesh_col": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "ret_gt_mesh_col": {
            "count": 10,
            "pct": 19.23076923076923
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
          "success": 17,
          "physical_grasp_slip": 7,
          "retrieval_plan_fail": 9,
          "retrieval_collision": 6,
          "approach_plan_fail": 4,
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
              "count": 7,
              "pct": 87.5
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
              "count": 10,
              "pct": 45.45454545454545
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
          "build_med_ms": 72.3927975,
          "ik_med_ms": 1561.6565,
          "plan_med_ms": 380.23130000000003,
          "total_wall_med_ms": 2459.0477025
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
        "build": 4777.774311000001,
        "ik": 90660.99299999997,
        "plan": 90480.443663
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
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
        "compute_device": "cpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Ioan A. Sucan",
          "Mark Moll",
          "Lydia E. Kavraki"
        ],
        "affiliation": "Rice University (evaluated via fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/MRA.2012.2205651",
        "repo_url": "https://github.com/ompl/ompl",
        "commit_sha": "9bf017da5118f570c5ae8260b61667d403d33021",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 202.98803199999998,
          "ik_med_ms": 640.2539999999999,
          "plan_med_ms": 59.6272205,
          "total_wall_med_ms": 1124.0639505
        },
        "notes": "Exclusive RTX 4090 Track A baseline: C++ OMPL RRT-Connect + FCL/5mm voxel."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 35,
          "pct": 70.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 30,
          "pct": 62.5,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 36,
            "pct": 69.23076923076923
          },
          "strict_cf_success": {
            "count": 33,
            "pct": 63.46153846153846
          },
          "pure_approach_ok": {
            "count": 48,
            "pct": 92.3076923076923
          },
          "pure_retrieval_ok": {
            "count": 37,
            "pct": 71.15384615384616
          },
          "app_gt_mesh_col": {
            "count": 0,
            "pct": 0.0
          },
          "ret_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "official_zxe": {
            "count": 34,
            "pct": 65.38461538461539
          },
          "grasp_contact_ok": {
            "count": 41,
            "pct": 78.84615384615384
          },
          "retract_contact_ok": {
            "count": 41,
            "pct": 78.84615384615384
          }
        },
        "failure_buckets": {
          "success": 33,
          "physical_grasp_slip": 7,
          "retrieval_plan_fail": 5,
          "retrieval_collision": 3,
          "approach_plan_fail": 4,
          "approach_collision": 0,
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
              "count": 3,
              "pct": 75.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 7,
              "pct": 87.5
            },
            "strict_cf": {
              "count": 7,
              "pct": 87.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 16,
              "pct": 72.72727272727273
            },
            "strict_cf": {
              "count": 16,
              "pct": 72.72727272727273
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 10,
              "pct": 55.55555555555556
            },
            "strict_cf": {
              "count": 7,
              "pct": 38.888888888888886
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 202.98803199999998,
          "ik_med_ms": 640.2539999999999,
          "plan_med_ms": 59.6272205,
          "total_wall_med_ms": 1124.0639505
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
        "build": 18425.242679000003,
        "ik": 34592.700000000004,
        "plan": 34783.45328400002
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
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
        "compute_device": "cpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Ioan A. Sucan",
          "Mark Moll",
          "Lydia E. Kavraki"
        ],
        "affiliation": "Rice University (evaluated via fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/MRA.2012.2205651",
        "repo_url": "https://github.com/ompl/ompl",
        "commit_sha": "9bf017da5118f570c5ae8260b61667d403d33021",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 141.33810499999998,
          "ik_med_ms": 1020.7305000000001,
          "plan_med_ms": 179.8191995,
          "total_wall_med_ms": 1454.4780934999999
        },
        "notes": "Exclusive RTX 4090 Track A baseline: C++ OMPL RRT-Connect + FCL/5mm voxel."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 27,
          "pct": 54.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 14,
          "pct": 29.166666666666668,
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
            "count": 15,
            "pct": 28.846153846153847
          },
          "pure_approach_ok": {
            "count": 48,
            "pct": 92.3076923076923
          },
          "pure_retrieval_ok": {
            "count": 30,
            "pct": 57.69230769230769
          },
          "app_gt_mesh_col": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "ret_gt_mesh_col": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "official_zxe": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "grasp_contact_ok": {
            "count": 41,
            "pct": 78.84615384615384
          },
          "retract_contact_ok": {
            "count": 41,
            "pct": 78.84615384615384
          }
        },
        "failure_buckets": {
          "success": 15,
          "physical_grasp_slip": 4,
          "retrieval_plan_fail": 12,
          "retrieval_collision": 11,
          "approach_plan_fail": 4,
          "approach_collision": 6,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 4,
              "pct": 100.0
            },
            "strict_cf": {
              "count": 3,
              "pct": 75.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 6,
              "pct": 75.0
            },
            "strict_cf": {
              "count": 2,
              "pct": 25.0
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
          "build_med_ms": 141.33810499999998,
          "ik_med_ms": 1020.7305000000001,
          "plan_med_ms": 179.8191995,
          "total_wall_med_ms": 1454.4780934999999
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
        "build": 9043.564216999996,
        "ik": 58726.323999999986,
        "plan": 46355.145805
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "vamp-fcit-full-pc",
        "method_name": "VAMP FCIT*",
        "track": "motion_planning",
        "mode": "full-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "cpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Tyler S. Wilson",
          "Wil Thomason",
          "Zachary Kingston",
          "Lydia E. Kavraki",
          "Jonathan D. Gammell"
        ],
        "affiliation": "University of Oxford / Rice University (evaluated via fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/ICRA55743.2025.11127785",
        "repo_url": "https://github.com/KavrakiLab/vamp",
        "commit_sha": "7a5052da0565ac17825af217ea82978ad46b28f6",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 102.5541915,
          "ik_med_ms": 786.9390000000001,
          "plan_med_ms": 30.393107999999998,
          "total_wall_med_ms": 921.322829
        },
        "notes": "Exclusive RTX 4090 Track A baseline: SIMD-vectorized VAMP FCIT*."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 18,
          "pct": 36.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 13,
          "pct": 27.083333333333332,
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
            "count": 15,
            "pct": 28.846153846153847
          },
          "pure_approach_ok": {
            "count": 48,
            "pct": 92.3076923076923
          },
          "pure_retrieval_ok": {
            "count": 19,
            "pct": 36.53846153846154
          },
          "app_gt_mesh_col": {
            "count": 10,
            "pct": 19.23076923076923
          },
          "ret_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "official_zxe": {
            "count": 18,
            "pct": 34.61538461538461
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
          "success": 15,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 16,
          "retrieval_collision": 2,
          "approach_plan_fail": 4,
          "approach_collision": 10,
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
              "count": 4,
              "pct": 50.0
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
              "count": 4,
              "pct": 22.22222222222222
            },
            "strict_cf": {
              "count": 3,
              "pct": 16.666666666666668
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 102.5541915,
          "ik_med_ms": 786.9390000000001,
          "plan_med_ms": 30.393107999999998,
          "total_wall_med_ms": 921.322829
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
        "build": 6768.262496,
        "ik": 40843.546999999984,
        "plan": 2033.066518
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "vamp-fcit-mesh",
        "method_name": "VAMP FCIT*",
        "track": "motion_planning",
        "mode": "exact-mesh",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "cpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Tyler S. Wilson",
          "Wil Thomason",
          "Zachary Kingston",
          "Lydia E. Kavraki",
          "Jonathan D. Gammell"
        ],
        "affiliation": "University of Oxford / Rice University (evaluated via fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/ICRA55743.2025.11127785",
        "repo_url": "https://github.com/KavrakiLab/vamp",
        "commit_sha": "7a5052da0565ac17825af217ea82978ad46b28f6",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 239.99767400000002,
          "ik_med_ms": 941.4155,
          "plan_med_ms": 77.704325,
          "total_wall_med_ms": 1307.2290845
        },
        "notes": "Exclusive RTX 4090 Track A baseline: SIMD-vectorized VAMP FCIT*."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 22,
          "pct": 44.0,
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
            "count": 23,
            "pct": 44.23076923076923
          },
          "strict_cf_success": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "pure_approach_ok": {
            "count": 48,
            "pct": 92.3076923076923
          },
          "pure_retrieval_ok": {
            "count": 23,
            "pct": 44.23076923076923
          },
          "app_gt_mesh_col": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "ret_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "official_zxe": {
            "count": 22,
            "pct": 42.30769230769231
          },
          "grasp_contact_ok": {
            "count": 41,
            "pct": 78.84615384615384
          },
          "retract_contact_ok": {
            "count": 41,
            "pct": 78.84615384615384
          }
        },
        "failure_buckets": {
          "success": 21,
          "physical_grasp_slip": 4,
          "retrieval_plan_fail": 15,
          "retrieval_collision": 2,
          "approach_plan_fail": 4,
          "approach_collision": 6,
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
              "count": 5,
              "pct": 62.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 10,
              "pct": 45.45454545454545
            },
            "strict_cf": {
              "count": 10,
              "pct": 45.45454545454545
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 5,
              "pct": 27.77777777777778
            },
            "strict_cf": {
              "count": 4,
              "pct": 22.22222222222222
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 239.99767400000002,
          "ik_med_ms": 941.4155,
          "plan_med_ms": 77.704325,
          "total_wall_med_ms": 1307.2290845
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
        "build": 12473.063403000006,
        "ik": 49802.54399999999,
        "plan": 5546.939428000001
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    },
    {
      "meta": {
        "submission_id": "vamp-fcit-partial-pc",
        "method_name": "VAMP FCIT*",
        "track": "motion_planning",
        "mode": "partial-pc",
        "protocol_version": "2.0",
        "sim_backend": "mujoco",
        "sim_backend_version": "mujoco_4.1.0_cpu",
        "isolation": "in_process",
        "compute_device": "cpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Tyler S. Wilson",
          "Wil Thomason",
          "Zachary Kingston",
          "Lydia E. Kavraki",
          "Jonathan D. Gammell"
        ],
        "affiliation": "University of Oxford / Rice University (evaluated via fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/ICRA55743.2025.11127785",
        "repo_url": "https://github.com/KavrakiLab/vamp",
        "commit_sha": "7a5052da0565ac17825af217ea82978ad46b28f6",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 117.4927365,
          "ik_med_ms": 700.5055,
          "plan_med_ms": 19.920305499999998,
          "total_wall_med_ms": 829.2275500000001
        },
        "notes": "Exclusive RTX 4090 Track A baseline: SIMD-vectorized VAMP FCIT*."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 27,
          "pct": 54.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 14,
          "pct": 29.166666666666668,
          "denominator": 48
        }
      },
      "summary": {
        "n": 52,
        "metrics": {
          "official_success": {
            "count": 28,
            "pct": 53.84615384615385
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
            "count": 9,
            "pct": 17.307692307692307
          },
          "ret_gt_mesh_col": {
            "count": 19,
            "pct": 36.53846153846154
          },
          "official_zxe": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "grasp_contact_ok": {
            "count": 41,
            "pct": 78.84615384615384
          },
          "retract_contact_ok": {
            "count": 41,
            "pct": 78.84615384615384
          }
        },
        "failure_buckets": {
          "success": 14,
          "physical_grasp_slip": 1,
          "retrieval_plan_fail": 10,
          "retrieval_collision": 14,
          "approach_plan_fail": 4,
          "approach_collision": 9,
          "start_invalid": 0
        },
        "categories": {
          "on_table": {
            "n": 4,
            "official": {
              "count": 4,
              "pct": 100.0
            },
            "strict_cf": {
              "count": 3,
              "pct": 75.0
            }
          },
          "in_drawer": {
            "n": 8,
            "official": {
              "count": 6,
              "pct": 75.0
            },
            "strict_cf": {
              "count": 1,
              "pct": 12.5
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
          "build_med_ms": 117.4927365,
          "ik_med_ms": 700.5055,
          "plan_med_ms": 19.920305499999998,
          "total_wall_med_ms": 829.2275500000001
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
        "build": 6914.170145999999,
        "ik": 37643.36800000001,
        "plan": 1315.778952
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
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
        "compute_device": "cpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Wil Thomason",
          "Zachary Kingston",
          "Lydia E. Kavraki"
        ],
        "affiliation": "Rice University (evaluated via fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/ICRA57147.2024.10611190",
        "repo_url": "https://github.com/KavrakiLab/vamp",
        "commit_sha": "7a5052da0565ac17825af217ea82978ad46b28f6",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 114.3466095,
          "ik_med_ms": 773.9805,
          "plan_med_ms": 28.7426415,
          "total_wall_med_ms": 901.6511075000001
        },
        "notes": "Exclusive RTX 4090 Track A baseline: SIMD-vectorized KavrakiLab VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 21,
          "pct": 42.0,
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
            "count": 26,
            "pct": 50.0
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
            "count": 20,
            "pct": 38.46153846153846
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
          "success": 17,
          "physical_grasp_slip": 6,
          "retrieval_plan_fail": 12,
          "retrieval_collision": 6,
          "approach_plan_fail": 2,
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
              "count": 3,
              "pct": 16.666666666666668
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 114.3466095,
          "ik_med_ms": 773.9805,
          "plan_med_ms": 28.7426415,
          "total_wall_med_ms": 901.6511075000001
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
        "build": 8022.8323629999995,
        "ik": 41479.505000000005,
        "plan": 1732.887661
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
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
        "compute_device": "cpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Wil Thomason",
          "Zachary Kingston",
          "Lydia E. Kavraki"
        ],
        "affiliation": "Rice University (evaluated via fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/ICRA57147.2024.10611190",
        "repo_url": "https://github.com/KavrakiLab/vamp",
        "commit_sha": "7a5052da0565ac17825af217ea82978ad46b28f6",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 249.9880015,
          "ik_med_ms": 999.392,
          "plan_med_ms": 64.94303149999999,
          "total_wall_med_ms": 1317.8013225
        },
        "notes": "Exclusive RTX 4090 Track A baseline: SIMD-vectorized KavrakiLab VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 22,
          "pct": 44.0,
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
            "count": 23,
            "pct": 44.23076923076923
          },
          "strict_cf_success": {
            "count": 17,
            "pct": 32.69230769230769
          },
          "pure_approach_ok": {
            "count": 49,
            "pct": 94.23076923076923
          },
          "pure_retrieval_ok": {
            "count": 25,
            "pct": 48.07692307692308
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
            "count": 21,
            "pct": 40.38461538461539
          },
          "grasp_contact_ok": {
            "count": 39,
            "pct": 75.0
          },
          "retract_contact_ok": {
            "count": 38,
            "pct": 73.07692307692308
          }
        },
        "failure_buckets": {
          "success": 17,
          "physical_grasp_slip": 7,
          "retrieval_plan_fail": 11,
          "retrieval_collision": 5,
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
              "count": 3,
              "pct": 37.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 12,
              "pct": 54.54545454545455
            },
            "strict_cf": {
              "count": 10,
              "pct": 45.45454545454545
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 5,
              "pct": 27.77777777777778
            },
            "strict_cf": {
              "count": 2,
              "pct": 11.11111111111111
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 249.9880015,
          "ik_med_ms": 999.392,
          "plan_med_ms": 64.94303149999999,
          "total_wall_med_ms": 1317.8013225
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
        "build": 21004.820716,
        "ik": 51123.361999999994,
        "plan": 4397.875807
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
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
        "compute_device": "cpu",
        "upstream_assets_commit": "2ed02606aff62372e842d6238517ebc248500da6",
        "authors": [
          "Wil Thomason",
          "Zachary Kingston",
          "Lydia E. Kavraki"
        ],
        "affiliation": "Rice University (evaluated via fetchbench-protocol v2.0)",
        "paper_url": "https://doi.org/10.1109/ICRA57147.2024.10611190",
        "repo_url": "https://github.com/KavrakiLab/vamp",
        "commit_sha": "7a5052da0565ac17825af217ea82978ad46b28f6",
        "source_ref": "refs/heads/main",
        "date": "2026-12-14",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD Ryzen 9 7950X 16-Core Processor",
          "num_threads": 32,
          "ram_gb": 124.9
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": true,
          "fixed_eval_client_version": "fetchbench-protocol==2.1.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 124.4003765,
          "ik_med_ms": 727.738,
          "plan_med_ms": 16.3106805,
          "total_wall_med_ms": 908.6808375
        },
        "notes": "Exclusive RTX 4090 Track A baseline: SIMD-vectorized KavrakiLab VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 26,
          "pct": 52.0,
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
            "count": 26,
            "pct": 50.0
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
            "count": 36,
            "pct": 69.23076923076923
          },
          "app_gt_mesh_col": {
            "count": 8,
            "pct": 15.384615384615385
          },
          "ret_gt_mesh_col": {
            "count": 19,
            "pct": 36.53846153846154
          },
          "official_zxe": {
            "count": 23,
            "pct": 44.23076923076923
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
          "success": 14,
          "physical_grasp_slip": 3,
          "retrieval_plan_fail": 6,
          "retrieval_collision": 17,
          "approach_plan_fail": 4,
          "approach_collision": 8,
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
              "count": 4,
              "pct": 50.0
            },
            "strict_cf": {
              "count": 1,
              "pct": 12.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 12,
              "pct": 54.54545454545455
            },
            "strict_cf": {
              "count": 10,
              "pct": 45.45454545454545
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
          "build_med_ms": 124.4003765,
          "ik_med_ms": 727.738,
          "plan_med_ms": 16.3106805,
          "total_wall_med_ms": 908.6808375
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
        "build": 13509.847677999998,
        "ik": 38525.049,
        "plan": 975.1792589999999
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/IRMVLab/fetchbench-leaderboard/releases/tag/v2.0.2-rtx4090-evidence",
        "hidden_tier2": false
      }
    }
  ]
};
