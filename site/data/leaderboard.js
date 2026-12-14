window.FETCHBENCH_LOCAL_DATA = {
  "protocol_version": "2.0",
  "protocol_repo": "https://github.com/ZhouYixuanRobtic/fetchbench-protocol",
  "protocol_tag": "v2.0.1",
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
          "ik_med_ms": 2236.4,
          "plan_med_ms": 22448.4,
          "total_wall_med_ms": 24626.05
        },
        "notes": "Fast-RUA-4B-SFT (Qwen3.5-4B) multi-turn Python RGB-D agent with native Cartesian DLS-IK robot.goto (zero GT leak)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 4,
          "pct": 8.0,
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
            "count": 4,
            "pct": 7.6923076923076925
          },
          "strict_cf_success": {
            "count": 2,
            "pct": 3.8461538461538463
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
            "count": 6,
            "pct": 11.538461538461538
          },
          "official_zxe": {
            "count": 4,
            "pct": 7.6923076923076925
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
          "success": 2,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 6,
          "approach_plan_fail": 12,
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
          "build_med_ms": 0.0,
          "ik_med_ms": 2236.4,
          "plan_med_ms": 22448.4,
          "total_wall_med_ms": 24626.05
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
        "ik": 129276.59999999999,
        "plan": 1148964.1000000003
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
          "ik_med_ms": 2920.8999999999996,
          "plan_med_ms": 21781.6,
          "total_wall_med_ms": 24185.55
        },
        "notes": "Fast-RUA-4B-SFT (Qwen3.5-4B) multi-turn Python RGB-D agent with collision-aware observed-depth VAMP RRT-Connect tool."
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
            "count": 38,
            "pct": 73.07692307692308
          },
          "pure_retrieval_ok": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "app_gt_mesh_col": {
            "count": 26,
            "pct": 50.0
          },
          "ret_gt_mesh_col": {
            "count": 5,
            "pct": 9.615384615384615
          },
          "official_zxe": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "grasp_contact_ok": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "retract_contact_ok": {
            "count": 9,
            "pct": 17.307692307692307
          }
        },
        "failure_buckets": {
          "success": 6,
          "physical_grasp_slip": 2,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 4,
          "approach_plan_fail": 14,
          "approach_collision": 26,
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
          "ik_med_ms": 2920.8999999999996,
          "plan_med_ms": 21781.6,
          "total_wall_med_ms": 24185.55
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
        "ik": 151477.7,
        "plan": 1098404.0999999999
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
          "ik_med_ms": 1267.0500000000002,
          "plan_med_ms": 22495.2,
          "total_wall_med_ms": 23203.85
        },
        "notes": "Fast-RUA-9B-SFT (Qwen3.5-9B) multi-turn Python RGB-D agent with native Cartesian DLS-IK robot.goto (zero GT leak)."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 6,
          "pct": 12.0,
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
            "count": 6,
            "pct": 11.538461538461538
          },
          "strict_cf_success": {
            "count": 5,
            "pct": 9.615384615384615
          },
          "pure_approach_ok": {
            "count": 38,
            "pct": 73.07692307692308
          },
          "pure_retrieval_ok": {
            "count": 13,
            "pct": 25.0
          },
          "app_gt_mesh_col": {
            "count": 26,
            "pct": 50.0
          },
          "ret_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "official_zxe": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "grasp_contact_ok": {
            "count": 13,
            "pct": 25.0
          },
          "retract_contact_ok": {
            "count": 9,
            "pct": 17.307692307692307
          }
        },
        "failure_buckets": {
          "success": 5,
          "physical_grasp_slip": 4,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 3,
          "approach_plan_fail": 14,
          "approach_collision": 26,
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
          "ik_med_ms": 1267.0500000000002,
          "plan_med_ms": 22495.2,
          "total_wall_med_ms": 23203.85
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
        "ik": 85722.30000000003,
        "plan": 1148856.2000000002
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
          "ik_med_ms": 1789.55,
          "plan_med_ms": 23639.199999999997,
          "total_wall_med_ms": 25426.7
        },
        "notes": "Fast-RUA-9B-SFT (Qwen3.5-9B) multi-turn Python RGB-D agent with collision-aware observed-depth VAMP RRT-Connect tool."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 7,
          "pct": 14.0,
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
            "count": 7,
            "pct": 13.461538461538462
          },
          "strict_cf_success": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "pure_approach_ok": {
            "count": 37,
            "pct": 71.15384615384616
          },
          "pure_retrieval_ok": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "app_gt_mesh_col": {
            "count": 24,
            "pct": 46.15384615384615
          },
          "ret_gt_mesh_col": {
            "count": 2,
            "pct": 3.8461538461538463
          },
          "official_zxe": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "grasp_contact_ok": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "retract_contact_ok": {
            "count": 10,
            "pct": 19.23076923076923
          }
        },
        "failure_buckets": {
          "success": 7,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 1,
          "approach_plan_fail": 15,
          "approach_collision": 24,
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
          "ik_med_ms": 1789.55,
          "plan_med_ms": 23639.199999999997,
          "total_wall_med_ms": 25426.7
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
        "ik": 111263.5,
        "plan": 1205399.7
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 124.631295,
          "ik_med_ms": 156.27550000000002,
          "plan_med_ms": 1585.2468079999999,
          "total_wall_med_ms": 2451.3723285
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): Contact-GraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.0",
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
          "count": 11,
          "pct": 22.916666666666668,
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
            "count": 12,
            "pct": 23.076923076923077
          },
          "pure_approach_ok": {
            "count": 36,
            "pct": 69.23076923076923
          },
          "pure_retrieval_ok": {
            "count": 24,
            "pct": 46.15384615384615
          },
          "app_gt_mesh_col": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "ret_gt_mesh_col": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "official_zxe": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "grasp_contact_ok": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "retract_contact_ok": {
            "count": 25,
            "pct": 48.07692307692308
          }
        },
        "failure_buckets": {
          "success": 12,
          "physical_grasp_slip": 7,
          "retrieval_plan_fail": 4,
          "retrieval_collision": 7,
          "approach_plan_fail": 16,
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
          "build_med_ms": 124.631295,
          "ik_med_ms": 156.27550000000002,
          "plan_med_ms": 1585.2468079999999,
          "total_wall_med_ms": 2451.3723285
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
        "build": 7290.5850329999985,
        "ik": 30244.361,
        "plan": 126260.919919
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 392.91159600000003,
          "ik_med_ms": 176.59750000000003,
          "plan_med_ms": 1070.0250525000001,
          "total_wall_med_ms": 1939.3280165
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): Contact-GraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.0",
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
          "count": 15,
          "pct": 31.25,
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
            "count": 37,
            "pct": 71.15384615384616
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
            "count": 4,
            "pct": 7.6923076923076925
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
            "count": 30,
            "pct": 57.69230769230769
          }
        },
        "failure_buckets": {
          "success": 16,
          "physical_grasp_slip": 6,
          "retrieval_plan_fail": 9,
          "retrieval_collision": 6,
          "approach_plan_fail": 15,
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
              "count": 9,
              "pct": 40.90909090909091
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
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 392.91159600000003,
          "ik_med_ms": 176.59750000000003,
          "plan_med_ms": 1070.0250525000001,
          "total_wall_med_ms": 1939.3280165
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
        "build": 22722.175078000007,
        "ik": 26937.376999999997,
        "plan": 91418.06200099997
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 183.673836,
          "ik_med_ms": 232.034,
          "plan_med_ms": 1178.5648824999998,
          "total_wall_med_ms": 2168.4309304999997
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): Contact-GraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.0",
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
          "count": 7,
          "pct": 14.583333333333334,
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
            "count": 37,
            "pct": 71.15384615384616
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
            "count": 16,
            "pct": 30.76923076923077
          },
          "official_zxe": {
            "count": 13,
            "pct": 25.0
          },
          "grasp_contact_ok": {
            "count": 29,
            "pct": 55.76923076923077
          },
          "retract_contact_ok": {
            "count": 24,
            "pct": 46.15384615384615
          }
        },
        "failure_buckets": {
          "success": 7,
          "physical_grasp_slip": 8,
          "retrieval_plan_fail": 2,
          "retrieval_collision": 17,
          "approach_plan_fail": 15,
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
          "build_med_ms": 183.673836,
          "ik_med_ms": 232.034,
          "plan_med_ms": 1178.5648824999998,
          "total_wall_med_ms": 2168.4309304999997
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
        "build": 11020.225433000001,
        "ik": 37192.09000000001,
        "plan": 87518.28501199998
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 145.556083,
          "ik_med_ms": 1679.7285000000002,
          "plan_med_ms": 745.415156,
          "total_wall_med_ms": 2973.47383
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): EdgeGraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.0",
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
            "count": 39,
            "pct": 75.0
          },
          "pure_retrieval_ok": {
            "count": 24,
            "pct": 46.15384615384615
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
            "count": 14,
            "pct": 26.923076923076923
          },
          "grasp_contact_ok": {
            "count": 27,
            "pct": 51.92307692307692
          },
          "retract_contact_ok": {
            "count": 25,
            "pct": 48.07692307692308
          }
        },
        "failure_buckets": {
          "success": 11,
          "physical_grasp_slip": 9,
          "retrieval_plan_fail": 5,
          "retrieval_collision": 8,
          "approach_plan_fail": 13,
          "approach_collision": 6,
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
              "count": 4,
              "pct": 50.0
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
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 145.556083,
          "ik_med_ms": 1679.7285000000002,
          "plan_med_ms": 745.415156,
          "total_wall_med_ms": 2973.47383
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
        "build": 8876.809297000002,
        "ik": 97737.64300000001,
        "plan": 100428.04249799995
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 411.326189,
          "ik_med_ms": 1319.5659999999998,
          "plan_med_ms": 215.327138,
          "total_wall_med_ms": 2542.8828435
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): EdgeGraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.0",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
      },
      "adjusted_scores": {
        "official_success": {
          "count": 27,
          "pct": 54.0,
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
            "count": 27,
            "pct": 51.92307692307692
          },
          "strict_cf_success": {
            "count": 22,
            "pct": 42.30769230769231
          },
          "pure_approach_ok": {
            "count": 44,
            "pct": 84.61538461538461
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
            "count": 7,
            "pct": 13.461538461538462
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
            "count": 35,
            "pct": 67.3076923076923
          }
        },
        "failure_buckets": {
          "success": 22,
          "physical_grasp_slip": 9,
          "retrieval_plan_fail": 5,
          "retrieval_collision": 7,
          "approach_plan_fail": 8,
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
              "count": 12,
              "pct": 54.54545454545455
            },
            "strict_cf": {
              "count": 11,
              "pct": 50.0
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
          "build_med_ms": 411.326189,
          "ik_med_ms": 1319.5659999999998,
          "plan_med_ms": 215.327138,
          "total_wall_med_ms": 2542.8828435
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
        "build": 23987.074905999998,
        "ik": 72107.281,
        "plan": 46967.66350800001
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 209.5697995,
          "ik_med_ms": 898.4159999999999,
          "plan_med_ms": 309.801923,
          "total_wall_med_ms": 2061.750113
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): EdgeGraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.0",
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
          "count": 5,
          "pct": 10.416666666666666,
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
            "count": 7,
            "pct": 13.461538461538462
          },
          "pure_approach_ok": {
            "count": 44,
            "pct": 84.61538461538461
          },
          "pure_retrieval_ok": {
            "count": 32,
            "pct": 61.53846153846154
          },
          "app_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "ret_gt_mesh_col": {
            "count": 19,
            "pct": 36.53846153846154
          },
          "official_zxe": {
            "count": 16,
            "pct": 30.76923076923077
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
          "success": 7,
          "physical_grasp_slip": 8,
          "retrieval_plan_fail": 9,
          "retrieval_collision": 16,
          "approach_plan_fail": 8,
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
              "count": 4,
              "pct": 18.181818181818183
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
          "build_med_ms": 209.5697995,
          "ik_med_ms": 898.4159999999999,
          "plan_med_ms": 309.801923,
          "total_wall_med_ms": 2061.750113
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
        "build": 12447.560993999998,
        "ik": 56972.275000000016,
        "plan": 64227.40955499999
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 134.3994105,
          "ik_med_ms": 1812.032,
          "plan_med_ms": 794.7103885,
          "total_wall_med_ms": 3400.9187365
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): GraspGen diffusion grasps.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.0",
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
            "count": 12,
            "pct": 23.076923076923077
          },
          "pure_approach_ok": {
            "count": 37,
            "pct": 71.15384615384616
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
            "count": 9,
            "pct": 17.307692307692307
          },
          "official_zxe": {
            "count": 15,
            "pct": 28.846153846153847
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
          "success": 12,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 6,
          "retrieval_collision": 9,
          "approach_plan_fail": 15,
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
          "build_med_ms": 134.3994105,
          "ik_med_ms": 1812.032,
          "plan_med_ms": 794.7103885,
          "total_wall_med_ms": 3400.9187365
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
        "build": 7314.008321999996,
        "ik": 104166.227,
        "plan": 99882.597631
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 388.6648345,
          "ik_med_ms": 1488.6515,
          "plan_med_ms": 276.64711350000005,
          "total_wall_med_ms": 2347.8851305
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): GraspGen diffusion grasps.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.0",
          "max_grasp_candidates": 200,
          "ompl_planner": "RRTConnect"
        }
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
            "count": 15,
            "pct": 28.846153846153847
          },
          "pure_approach_ok": {
            "count": 35,
            "pct": 67.3076923076923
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
            "count": 7,
            "pct": 13.461538461538462
          },
          "official_zxe": {
            "count": 20,
            "pct": 38.46153846153846
          },
          "grasp_contact_ok": {
            "count": 30,
            "pct": 57.69230769230769
          },
          "retract_contact_ok": {
            "count": 29,
            "pct": 55.76923076923077
          }
        },
        "failure_buckets": {
          "success": 15,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 6,
          "retrieval_collision": 9,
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
          "build_med_ms": 388.6648345,
          "ik_med_ms": 1488.6515,
          "plan_med_ms": 276.64711350000005,
          "total_wall_med_ms": 2347.8851305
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
        "build": 21903.918252999996,
        "ik": 81123.774,
        "plan": 21993.650752999987
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 203.11489,
          "ik_med_ms": 1323.3145,
          "plan_med_ms": 407.86596899999995,
          "total_wall_med_ms": 2075.213297
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): GraspGen diffusion grasps.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.0",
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
          "count": 8,
          "pct": 16.666666666666668,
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
            "count": 8,
            "pct": 15.384615384615385
          },
          "pure_approach_ok": {
            "count": 41,
            "pct": 78.84615384615384
          },
          "pure_retrieval_ok": {
            "count": 23,
            "pct": 44.23076923076923
          },
          "app_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "ret_gt_mesh_col": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "official_zxe": {
            "count": 16,
            "pct": 30.76923076923077
          },
          "grasp_contact_ok": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "retract_contact_ok": {
            "count": 32,
            "pct": 61.53846153846154
          }
        },
        "failure_buckets": {
          "success": 8,
          "physical_grasp_slip": 4,
          "retrieval_plan_fail": 11,
          "retrieval_collision": 14,
          "approach_plan_fail": 11,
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
          "build_med_ms": 203.11489,
          "ik_med_ms": 1323.3145,
          "plan_med_ms": 407.86596899999995,
          "total_wall_med_ms": 2075.213297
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
        "build": 12143.570274,
        "ik": 78027.093,
        "plan": 58089.13904900002
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 121.76215149999999,
          "ik_med_ms": 386.5795,
          "plan_med_ms": 958.3593655,
          "total_wall_med_ms": 1935.8166695
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): M2T2 masked transformer.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.0",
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
            "count": 31,
            "pct": 59.61538461538461
          },
          "pure_retrieval_ok": {
            "count": 20,
            "pct": 38.46153846153846
          },
          "app_gt_mesh_col": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "ret_gt_mesh_col": {
            "count": 8,
            "pct": 15.384615384615385
          },
          "official_zxe": {
            "count": 18,
            "pct": 34.61538461538461
          },
          "grasp_contact_ok": {
            "count": 28,
            "pct": 53.84615384615385
          },
          "retract_contact_ok": {
            "count": 28,
            "pct": 53.84615384615385
          }
        },
        "failure_buckets": {
          "success": 9,
          "physical_grasp_slip": 2,
          "retrieval_plan_fail": 5,
          "retrieval_collision": 8,
          "approach_plan_fail": 21,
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
              "count": 7,
              "pct": 87.5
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
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 121.76215149999999,
          "ik_med_ms": 386.5795,
          "plan_med_ms": 958.3593655,
          "total_wall_med_ms": 1935.8166695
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
        "build": 8115.116215999999,
        "ik": 60009.83,
        "plan": 91784.73815399998
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 383.81413799999996,
          "ik_med_ms": 256.449,
          "plan_med_ms": 511.8949355,
          "total_wall_med_ms": 1574.0466099999999
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): M2T2 masked transformer.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.0",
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
          "count": 16,
          "pct": 33.333333333333336,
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
            "count": 16,
            "pct": 30.76923076923077
          },
          "pure_approach_ok": {
            "count": 30,
            "pct": 57.69230769230769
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
            "count": 6,
            "pct": 11.538461538461538
          },
          "official_zxe": {
            "count": 19,
            "pct": 36.53846153846154
          },
          "grasp_contact_ok": {
            "count": 23,
            "pct": 44.23076923076923
          },
          "retract_contact_ok": {
            "count": 23,
            "pct": 44.23076923076923
          }
        },
        "failure_buckets": {
          "success": 16,
          "physical_grasp_slip": 3,
          "retrieval_plan_fail": 4,
          "retrieval_collision": 7,
          "approach_plan_fail": 22,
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
              "count": 4,
              "pct": 50.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 5,
              "pct": 22.727272727272727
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
              "count": 4,
              "pct": 22.22222222222222
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 383.81413799999996,
          "ik_med_ms": 256.449,
          "plan_med_ms": 511.8949355,
          "total_wall_med_ms": 1574.0466099999999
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
        "build": 20222.966358000005,
        "ik": 50260.08099999999,
        "plan": 56017.17515499999
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 183.35057899999998,
          "ik_med_ms": 115.9145,
          "plan_med_ms": 520.5109735000001,
          "total_wall_med_ms": 1154.5783135
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): M2T2 masked transformer.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.0",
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
          "count": 6,
          "pct": 12.5,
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
            "count": 7,
            "pct": 13.461538461538462
          },
          "pure_approach_ok": {
            "count": 33,
            "pct": 63.46153846153846
          },
          "pure_retrieval_ok": {
            "count": 23,
            "pct": 44.23076923076923
          },
          "app_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "ret_gt_mesh_col": {
            "count": 13,
            "pct": 25.0
          },
          "official_zxe": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "grasp_contact_ok": {
            "count": 26,
            "pct": 50.0
          },
          "retract_contact_ok": {
            "count": 26,
            "pct": 50.0
          }
        },
        "failure_buckets": {
          "success": 7,
          "physical_grasp_slip": 4,
          "retrieval_plan_fail": 6,
          "retrieval_collision": 12,
          "approach_plan_fail": 19,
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
          "build_med_ms": 183.35057899999998,
          "ik_med_ms": 115.9145,
          "plan_med_ms": 520.5109735000001,
          "total_wall_med_ms": 1154.5783135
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
        "build": 17116.011765,
        "ik": 44921.42499999999,
        "plan": 48134.484606000005
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 153.09477700000002,
          "ik_med_ms": 1618.5285,
          "plan_med_ms": 687.398293,
          "total_wall_med_ms": 3011.7897384999997
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): VN-EdgeGraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.0",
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
            "count": 43,
            "pct": 82.6923076923077
          },
          "pure_retrieval_ok": {
            "count": 28,
            "pct": 53.84615384615385
          },
          "app_gt_mesh_col": {
            "count": 8,
            "pct": 15.384615384615385
          },
          "ret_gt_mesh_col": {
            "count": 10,
            "pct": 19.23076923076923
          },
          "official_zxe": {
            "count": 18,
            "pct": 34.61538461538461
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
          "success": 12,
          "physical_grasp_slip": 8,
          "retrieval_plan_fail": 7,
          "retrieval_collision": 8,
          "approach_plan_fail": 9,
          "approach_collision": 8,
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
          "build_med_ms": 153.09477700000002,
          "ik_med_ms": 1618.5285,
          "plan_med_ms": 687.398293,
          "total_wall_med_ms": 3011.7897384999997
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
        "build": 9014.079762999998,
        "ik": 85468.485,
        "plan": 106546.128709
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 415.08227150000005,
          "ik_med_ms": 1141.395,
          "plan_med_ms": 309.1900025,
          "total_wall_med_ms": 2438.333235
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): VN-EdgeGraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.0",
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
          "count": 18,
          "pct": 37.5,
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
            "count": 45,
            "pct": 86.53846153846153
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
            "count": 4,
            "pct": 7.6923076923076925
          },
          "official_zxe": {
            "count": 22,
            "pct": 42.30769230769231
          },
          "grasp_contact_ok": {
            "count": 32,
            "pct": 61.53846153846154
          },
          "retract_contact_ok": {
            "count": 33,
            "pct": 63.46153846153846
          }
        },
        "failure_buckets": {
          "success": 21,
          "physical_grasp_slip": 13,
          "retrieval_plan_fail": 5,
          "retrieval_collision": 6,
          "approach_plan_fail": 7,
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
          "build_med_ms": 415.08227150000005,
          "ik_med_ms": 1141.395,
          "plan_med_ms": 309.1900025,
          "total_wall_med_ms": 2438.333235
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
        "build": 24785.817601,
        "ik": 65218.11800000002,
        "plan": 62036.59853800001
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 205.2167675,
          "ik_med_ms": 777.654,
          "plan_med_ms": 363.1777745,
          "total_wall_med_ms": 1923.781744
        },
        "notes": "Exclusive RTX 4090 Track B (locked OMPL RRT-Connect, cap 200): VN-EdgeGraspNet.",
        "grasp_eval_meta": {
          "fixed_motion_planner_id": "ompl_rrtconnect",
          "fixed_motion_planner_version": "fetchbench-protocol==2.0.0",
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
          "count": 2,
          "pct": 4.166666666666667,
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
            "count": 3,
            "pct": 5.769230769230769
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
            "count": 5,
            "pct": 9.615384615384615
          },
          "ret_gt_mesh_col": {
            "count": 18,
            "pct": 34.61538461538461
          },
          "official_zxe": {
            "count": 10,
            "pct": 19.23076923076923
          },
          "grasp_contact_ok": {
            "count": 32,
            "pct": 61.53846153846154
          },
          "retract_contact_ok": {
            "count": 30,
            "pct": 57.69230769230769
          }
        },
        "failure_buckets": {
          "success": 3,
          "physical_grasp_slip": 9,
          "retrieval_plan_fail": 11,
          "retrieval_collision": 14,
          "approach_plan_fail": 9,
          "approach_collision": 6,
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
          "build_med_ms": 205.2167675,
          "ik_med_ms": 777.654,
          "plan_med_ms": 363.1777745,
          "total_wall_med_ms": 1923.781744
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
        "build": 11034.111202000002,
        "ik": 58579.481000000014,
        "plan": 82171.64330399998
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 111.99873500000001,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1776.166799,
          "total_wall_med_ms": 1908.2954169999998
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: EdgeGraspNet + 1,451-sphere cuRoboV2-Fast."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 14,
          "pct": 28.0,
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
            "count": 15,
            "pct": 28.846153846153847
          },
          "strict_cf_success": {
            "count": 13,
            "pct": 25.0
          },
          "pure_approach_ok": {
            "count": 36,
            "pct": 69.23076923076923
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
            "count": 14,
            "pct": 26.923076923076923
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
          "success": 13,
          "physical_grasp_slip": 9,
          "retrieval_plan_fail": 8,
          "retrieval_collision": 5,
          "approach_plan_fail": 16,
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
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 111.99873500000001,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1776.166799,
          "total_wall_med_ms": 1908.2954169999998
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
        "build": 5636.653851,
        "ik": 0.0,
        "plan": 131317.072441
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 145.8940365,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1881.9369995,
          "total_wall_med_ms": 2039.371234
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
          "count": 14,
          "pct": 29.166666666666668,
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
            "count": 18,
            "pct": 34.61538461538461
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
            "count": 16,
            "pct": 30.76923076923077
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
          "success": 14,
          "physical_grasp_slip": 9,
          "retrieval_plan_fail": 9,
          "retrieval_collision": 3,
          "approach_plan_fail": 17,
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
              "count": 9,
              "pct": 40.90909090909091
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
          "build_med_ms": 145.8940365,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1881.9369995,
          "total_wall_med_ms": 2039.371234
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
        "build": 7475.834121,
        "ik": 0.0,
        "plan": 105709.84483399997
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 234.019307,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1841.3901495,
          "total_wall_med_ms": 2082.189241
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
            "count": 8,
            "pct": 15.384615384615385
          },
          "pure_approach_ok": {
            "count": 43,
            "pct": 82.6923076923077
          },
          "pure_retrieval_ok": {
            "count": 28,
            "pct": 53.84615384615385
          },
          "app_gt_mesh_col": {
            "count": 2,
            "pct": 3.8461538461538463
          },
          "ret_gt_mesh_col": {
            "count": 13,
            "pct": 25.0
          },
          "official_zxe": {
            "count": 16,
            "pct": 30.76923076923077
          },
          "grasp_contact_ok": {
            "count": 37,
            "pct": 71.15384615384616
          },
          "retract_contact_ok": {
            "count": 35,
            "pct": 67.3076923076923
          }
        },
        "failure_buckets": {
          "success": 8,
          "physical_grasp_slip": 7,
          "retrieval_plan_fail": 13,
          "retrieval_collision": 13,
          "approach_plan_fail": 9,
          "approach_collision": 2,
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
          "build_med_ms": 234.019307,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1841.3901495,
          "total_wall_med_ms": 2082.189241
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
        "build": 12760.854298999999,
        "ik": 0.0,
        "plan": 111766.971108
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 190.44140449999998,
          "ik_med_ms": 217.6605,
          "plan_med_ms": 154.35049700000002,
          "total_wall_med_ms": 556.3898275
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
          "count": 11,
          "pct": 22.916666666666668,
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
            "count": 11,
            "pct": 21.153846153846153
          },
          "pure_approach_ok": {
            "count": 33,
            "pct": 63.46153846153846
          },
          "pure_retrieval_ok": {
            "count": 16,
            "pct": 30.76923076923077
          },
          "app_gt_mesh_col": {
            "count": 5,
            "pct": 9.615384615384615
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
            "count": 22,
            "pct": 42.30769230769231
          },
          "retract_contact_ok": {
            "count": 20,
            "pct": 38.46153846153846
          }
        },
        "failure_buckets": {
          "success": 11,
          "physical_grasp_slip": 10,
          "retrieval_plan_fail": 4,
          "retrieval_collision": 3,
          "approach_plan_fail": 19,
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
              "count": 5,
              "pct": 22.727272727272727
            },
            "strict_cf": {
              "count": 4,
              "pct": 18.181818181818183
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
          "build_med_ms": 190.44140449999998,
          "ik_med_ms": 217.6605,
          "plan_med_ms": 154.35049700000002,
          "total_wall_med_ms": 556.3898275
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
        "build": 10060.536425,
        "ik": 10959.692000000003,
        "plan": 9975.496020000002
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 228.388497,
          "ik_med_ms": 202.94850000000002,
          "plan_med_ms": 200.37910449999998,
          "total_wall_med_ms": 635.74465
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: EdgeGraspNet + SIMD VAMP RRT-Connect."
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
            "count": 3,
            "pct": 5.769230769230769
          },
          "ret_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "official_zxe": {
            "count": 17,
            "pct": 32.69230769230769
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
          "success": 14,
          "physical_grasp_slip": 9,
          "retrieval_plan_fail": 5,
          "retrieval_collision": 4,
          "approach_plan_fail": 17,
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
              "count": 5,
              "pct": 22.727272727272727
            },
            "strict_cf": {
              "count": 4,
              "pct": 18.181818181818183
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
          "build_med_ms": 228.388497,
          "ik_med_ms": 202.94850000000002,
          "plan_med_ms": 200.37910449999998,
          "total_wall_med_ms": 635.74465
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
        "build": 11450.547702000002,
        "ik": 10839.023999999994,
        "plan": 13379.715768
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 229.0727785,
          "ik_med_ms": 152.333,
          "plan_med_ms": 130.707583,
          "total_wall_med_ms": 521.9390195
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: EdgeGraspNet + SIMD VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 16,
          "pct": 32.0,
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
            "count": 16,
            "pct": 30.76923076923077
          },
          "strict_cf_success": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "pure_approach_ok": {
            "count": 34,
            "pct": 65.38461538461539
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
          "physical_grasp_slip": 7,
          "retrieval_plan_fail": 8,
          "retrieval_collision": 9,
          "approach_plan_fail": 18,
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
          "build_med_ms": 229.0727785,
          "ik_med_ms": 152.333,
          "plan_med_ms": 130.707583,
          "total_wall_med_ms": 521.9390195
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
        "build": 12986.763472000002,
        "ik": 8432.644,
        "plan": 7511.9243050000005
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 109.9301875,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1892.43077,
          "total_wall_med_ms": 2017.0309204999999
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: GraspGen + 1,451-sphere cuRoboV2-Fast."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 12,
          "pct": 24.0,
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
            "count": 11,
            "pct": 21.153846153846153
          },
          "pure_approach_ok": {
            "count": 37,
            "pct": 71.15384615384616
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
            "count": 5,
            "pct": 9.615384615384615
          },
          "official_zxe": {
            "count": 13,
            "pct": 25.0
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
          "success": 11,
          "physical_grasp_slip": 8,
          "retrieval_plan_fail": 11,
          "retrieval_collision": 4,
          "approach_plan_fail": 15,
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
              "count": 9,
              "pct": 40.90909090909091
            },
            "strict_cf": {
              "count": 7,
              "pct": 31.818181818181817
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
          "build_med_ms": 109.9301875,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1892.43077,
          "total_wall_med_ms": 2017.0309204999999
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
        "build": 5658.279746999999,
        "ik": 0.0,
        "plan": 116046.587011
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 147.4362435,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1876.2780855,
          "total_wall_med_ms": 1995.6795120000002
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: GraspGen + 1,451-sphere cuRoboV2-Fast."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 19,
          "pct": 38.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 17,
          "pct": 35.416666666666664,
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
            "count": 17,
            "pct": 32.69230769230769
          },
          "pure_approach_ok": {
            "count": 34,
            "pct": 65.38461538461539
          },
          "pure_retrieval_ok": {
            "count": 20,
            "pct": 38.46153846153846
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
            "count": 17,
            "pct": 32.69230769230769
          },
          "grasp_contact_ok": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "retract_contact_ok": {
            "count": 26,
            "pct": 50.0
          }
        },
        "failure_buckets": {
          "success": 17,
          "physical_grasp_slip": 10,
          "retrieval_plan_fail": 5,
          "retrieval_collision": 2,
          "approach_plan_fail": 18,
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
              "count": 7,
              "pct": 31.818181818181817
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
              "count": 4,
              "pct": 22.22222222222222
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 147.4362435,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1876.2780855,
          "total_wall_med_ms": 1995.6795120000002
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
        "build": 7466.325777,
        "ik": 0.0,
        "plan": 108544.058055
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 245.863206,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1874.0810095000002,
          "total_wall_med_ms": 2137.3742065
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: GraspGen + 1,451-sphere cuRoboV2-Fast."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 15,
          "pct": 30.0,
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
            "count": 16,
            "pct": 30.76923076923077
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
            "count": 32,
            "pct": 61.53846153846154
          },
          "app_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "ret_gt_mesh_col": {
            "count": 17,
            "pct": 32.69230769230769
          },
          "official_zxe": {
            "count": 15,
            "pct": 28.846153846153847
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
          "success": 9,
          "physical_grasp_slip": 10,
          "retrieval_plan_fail": 11,
          "retrieval_collision": 19,
          "approach_plan_fail": 2,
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
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 245.863206,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1874.0810095000002,
          "total_wall_med_ms": 2137.3742065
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
        "build": 13646.596096000007,
        "ik": 0.0,
        "plan": 211081.84835600003
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 187.97593999999998,
          "ik_med_ms": 251.47899999999998,
          "plan_med_ms": 265.32827050000003,
          "total_wall_med_ms": 702.1587515
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: GraspGen + SIMD VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 15,
          "pct": 30.0,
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
            "count": 16,
            "pct": 30.76923076923077
          },
          "strict_cf_success": {
            "count": 9,
            "pct": 17.307692307692307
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
            "count": 23,
            "pct": 44.23076923076923
          },
          "retract_contact_ok": {
            "count": 22,
            "pct": 42.30769230769231
          }
        },
        "failure_buckets": {
          "success": 9,
          "physical_grasp_slip": 2,
          "retrieval_plan_fail": 5,
          "retrieval_collision": 6,
          "approach_plan_fail": 23,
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
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 187.97593999999998,
          "ik_med_ms": 251.47899999999998,
          "plan_med_ms": 265.32827050000003,
          "total_wall_med_ms": 702.1587515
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
        "build": 9860.473266999998,
        "ik": 12739.072,
        "plan": 14616.940048999999
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 224.31442349999998,
          "ik_med_ms": 228.526,
          "plan_med_ms": 293.745816,
          "total_wall_med_ms": 749.9095515
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: GraspGen + SIMD VAMP RRT-Connect."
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
            "count": 14,
            "pct": 26.923076923076923
          },
          "strict_cf_success": {
            "count": 11,
            "pct": 21.153846153846153
          },
          "pure_approach_ok": {
            "count": 30,
            "pct": 57.69230769230769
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
            "count": 1,
            "pct": 1.9230769230769231
          },
          "official_zxe": {
            "count": 12,
            "pct": 23.076923076923077
          },
          "grasp_contact_ok": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "retract_contact_ok": {
            "count": 25,
            "pct": 48.07692307692308
          }
        },
        "failure_buckets": {
          "success": 11,
          "physical_grasp_slip": 3,
          "retrieval_plan_fail": 10,
          "retrieval_collision": 3,
          "approach_plan_fail": 22,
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
              "count": 7,
              "pct": 31.818181818181817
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
          "build_med_ms": 224.31442349999998,
          "ik_med_ms": 228.526,
          "plan_med_ms": 293.745816,
          "total_wall_med_ms": 749.9095515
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
        "build": 11432.163533999998,
        "ik": 12566.435000000003,
        "plan": 20181.45610399999
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 230.02772499999998,
          "ik_med_ms": 207.755,
          "plan_med_ms": 229.78751599999998,
          "total_wall_med_ms": 685.0918245
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: GraspGen + SIMD VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 15,
          "pct": 30.0,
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
            "count": 10,
            "pct": 19.23076923076923
          },
          "pure_approach_ok": {
            "count": 34,
            "pct": 65.38461538461539
          },
          "pure_retrieval_ok": {
            "count": 22,
            "pct": 42.30769230769231
          },
          "app_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "ret_gt_mesh_col": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "official_zxe": {
            "count": 13,
            "pct": 25.0
          },
          "grasp_contact_ok": {
            "count": 27,
            "pct": 51.92307692307692
          },
          "retract_contact_ok": {
            "count": 27,
            "pct": 51.92307692307692
          }
        },
        "failure_buckets": {
          "success": 10,
          "physical_grasp_slip": 2,
          "retrieval_plan_fail": 8,
          "retrieval_collision": 11,
          "approach_plan_fail": 18,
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
              "count": 2,
              "pct": 11.11111111111111
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 230.02772499999998,
          "ik_med_ms": 207.755,
          "plan_med_ms": 229.78751599999998,
          "total_wall_med_ms": 685.0918245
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
        "build": 12298.874040000002,
        "ik": 11237.025999999998,
        "plan": 12543.221973
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 184.8129955,
          "ik_med_ms": 114.0485,
          "plan_med_ms": 547.3872395000001,
          "total_wall_med_ms": 942.7301185
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: M2T2 + SIMD VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 11,
          "pct": 22.0,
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
            "count": 11,
            "pct": 21.153846153846153
          },
          "strict_cf_success": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "pure_approach_ok": {
            "count": 29,
            "pct": 55.76923076923077
          },
          "pure_retrieval_ok": {
            "count": 13,
            "pct": 25.0
          },
          "app_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "ret_gt_mesh_col": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "official_zxe": {
            "count": 10,
            "pct": 19.23076923076923
          },
          "grasp_contact_ok": {
            "count": 24,
            "pct": 46.15384615384615
          },
          "retract_contact_ok": {
            "count": 24,
            "pct": 46.15384615384615
          }
        },
        "failure_buckets": {
          "success": 6,
          "physical_grasp_slip": 3,
          "retrieval_plan_fail": 9,
          "retrieval_collision": 7,
          "approach_plan_fail": 23,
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
              "count": 4,
              "pct": 50.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 1,
              "pct": 4.545454545454546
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
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 184.8129955,
          "ik_med_ms": 114.0485,
          "plan_med_ms": 547.3872395000001,
          "total_wall_med_ms": 942.7301185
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
        "build": 9802.610788000002,
        "ik": 9691.039,
        "plan": 35715.576482000004
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 211.33705750000001,
          "ik_med_ms": 94.21350000000001,
          "plan_med_ms": 706.4174445,
          "total_wall_med_ms": 1089.6263745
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
          "count": 12,
          "pct": 25.0,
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
            "count": 12,
            "pct": 23.076923076923077
          },
          "pure_approach_ok": {
            "count": 30,
            "pct": 57.69230769230769
          },
          "pure_retrieval_ok": {
            "count": 13,
            "pct": 25.0
          },
          "app_gt_mesh_col": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "ret_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "official_zxe": {
            "count": 13,
            "pct": 25.0
          },
          "grasp_contact_ok": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "retract_contact_ok": {
            "count": 24,
            "pct": 46.15384615384615
          }
        },
        "failure_buckets": {
          "success": 12,
          "physical_grasp_slip": 6,
          "retrieval_plan_fail": 8,
          "retrieval_collision": 1,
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
          "build_med_ms": 211.33705750000001,
          "ik_med_ms": 94.21350000000001,
          "plan_med_ms": 706.4174445,
          "total_wall_med_ms": 1089.6263745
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
        "build": 11431.286603,
        "ik": 8950.554,
        "plan": 55675.65927599999
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 205.887436,
          "ik_med_ms": 98.547,
          "plan_med_ms": 448.333743,
          "total_wall_med_ms": 940.1085865
        },
        "notes": "Exclusive RTX 4090 Track C1 joint pipeline: M2T2 + SIMD VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 16,
          "pct": 32.0,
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
            "count": 17,
            "pct": 32.69230769230769
          },
          "strict_cf_success": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "pure_approach_ok": {
            "count": 23,
            "pct": 44.23076923076923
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
            "count": 8,
            "pct": 15.384615384615385
          },
          "official_zxe": {
            "count": 14,
            "pct": 26.923076923076923
          },
          "grasp_contact_ok": {
            "count": 19,
            "pct": 36.53846153846154
          },
          "retract_contact_ok": {
            "count": 19,
            "pct": 36.53846153846154
          }
        },
        "failure_buckets": {
          "success": 9,
          "physical_grasp_slip": 3,
          "retrieval_plan_fail": 1,
          "retrieval_collision": 9,
          "approach_plan_fail": 29,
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
              "count": 3,
              "pct": 37.5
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
          "build_med_ms": 205.887436,
          "ik_med_ms": 98.547,
          "plan_med_ms": 448.333743,
          "total_wall_med_ms": 940.1085865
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
        "build": 12605.881882000005,
        "ik": 8756.529999999995,
        "plan": 29186.126800999995
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 138.449095,
          "ik_med_ms": 0.0,
          "plan_med_ms": 2078.494325,
          "total_wall_med_ms": 2215.133064
        },
        "notes": "Exclusive RTX 4090 Track A baseline: NVlabs cuRoboV2-Fast with 1,451-sphere conservative FR3."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 13,
          "pct": 26.0,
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
            "count": 13,
            "pct": 25.0
          },
          "strict_cf_success": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "pure_approach_ok": {
            "count": 33,
            "pct": 63.46153846153846
          },
          "pure_retrieval_ok": {
            "count": 16,
            "pct": 30.76923076923077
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
            "count": 12,
            "pct": 23.076923076923077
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
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 13,
          "retrieval_collision": 5,
          "approach_plan_fail": 19,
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
          "build_med_ms": 138.449095,
          "ik_med_ms": 0.0,
          "plan_med_ms": 2078.494325,
          "total_wall_med_ms": 2215.133064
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
        "build": 6510.357194,
        "ik": 0.0,
        "plan": 152111.29562999998
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 164.882412,
          "ik_med_ms": 0.0,
          "plan_med_ms": 2099.0094655000003,
          "total_wall_med_ms": 2267.8762344999996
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
            "count": 13,
            "pct": 25.0
          },
          "pure_approach_ok": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "pure_retrieval_ok": {
            "count": 18,
            "pct": 34.61538461538461
          },
          "app_gt_mesh_col": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "ret_gt_mesh_col": {
            "count": 2,
            "pct": 3.8461538461538463
          },
          "official_zxe": {
            "count": 16,
            "pct": 30.76923076923077
          },
          "grasp_contact_ok": {
            "count": 28,
            "pct": 53.84615384615385
          },
          "retract_contact_ok": {
            "count": 28,
            "pct": 53.84615384615385
          }
        },
        "failure_buckets": {
          "success": 13,
          "physical_grasp_slip": 3,
          "retrieval_plan_fail": 10,
          "retrieval_collision": 4,
          "approach_plan_fail": 21,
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
              "count": 8,
              "pct": 36.36363636363637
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
          "build_med_ms": 164.882412,
          "ik_med_ms": 0.0,
          "plan_med_ms": 2099.0094655000003,
          "total_wall_med_ms": 2267.8762344999996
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
        "build": 8314.010151,
        "ik": 0.0,
        "plan": 126033.02111799996
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 265.929204,
          "ik_med_ms": 0.0,
          "plan_med_ms": 2293.5406505,
          "total_wall_med_ms": 2560.0591305
        },
        "notes": "Exclusive RTX 4090 Track A baseline: NVlabs cuRoboV2-Fast with 1,451-sphere conservative FR3."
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
            "count": 19,
            "pct": 36.53846153846154
          },
          "strict_cf_success": {
            "count": 8,
            "pct": 15.384615384615385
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
            "count": 2,
            "pct": 3.8461538461538463
          },
          "ret_gt_mesh_col": {
            "count": 21,
            "pct": 40.38461538461539
          },
          "official_zxe": {
            "count": 17,
            "pct": 32.69230769230769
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
          "success": 8,
          "physical_grasp_slip": 6,
          "retrieval_plan_fail": 11,
          "retrieval_collision": 21,
          "approach_plan_fail": 4,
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
              "count": 8,
              "pct": 36.36363636363637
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
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 265.929204,
          "ik_med_ms": 0.0,
          "plan_med_ms": 2293.5406505,
          "total_wall_med_ms": 2560.0591305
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
        "build": 14231.540422999995,
        "ik": 0.0,
        "plan": 221085.465721
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 156.7037245,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1604.800138,
          "total_wall_med_ms": 1750.157201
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
            "count": 15,
            "pct": 28.846153846153847
          },
          "pure_approach_ok": {
            "count": 50,
            "pct": 96.15384615384616
          },
          "pure_retrieval_ok": {
            "count": 28,
            "pct": 53.84615384615385
          },
          "app_gt_mesh_col": {
            "count": 6,
            "pct": 11.538461538461538
          },
          "ret_gt_mesh_col": {
            "count": 9,
            "pct": 17.307692307692307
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
            "count": 38,
            "pct": 73.07692307692308
          }
        },
        "failure_buckets": {
          "success": 15,
          "physical_grasp_slip": 7,
          "retrieval_plan_fail": 12,
          "retrieval_collision": 10,
          "approach_plan_fail": 2,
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
              "count": 2,
              "pct": 11.11111111111111
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 156.7037245,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1604.800138,
          "total_wall_med_ms": 1750.157201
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
        "build": 8374.185909000002,
        "ik": 0.0,
        "plan": 117854.04418199998
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 190.477776,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1604.6830694999999,
          "total_wall_med_ms": 1785.107479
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
            "count": 17,
            "pct": 32.69230769230769
          },
          "pure_approach_ok": {
            "count": 49,
            "pct": 94.23076923076923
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
            "count": 22,
            "pct": 42.30769230769231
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
          "success": 17,
          "physical_grasp_slip": 7,
          "retrieval_plan_fail": 12,
          "retrieval_collision": 4,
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
          "build_med_ms": 190.477776,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1604.6830694999999,
          "total_wall_med_ms": 1785.107479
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
        "build": 10240.010659000003,
        "ik": 0.0,
        "plan": 93552.63495900003
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 271.2757375,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1615.555707,
          "total_wall_med_ms": 1893.567538
        },
        "notes": "Exclusive RTX 4090 Track A baseline: NVlabs cuRoboV2-Fast with default 61-sphere FR3."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 17,
          "pct": 34.0,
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
            "count": 18,
            "pct": 34.61538461538461
          },
          "strict_cf_success": {
            "count": 9,
            "pct": 17.307692307692307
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
            "count": 12,
            "pct": 23.076923076923077
          },
          "ret_gt_mesh_col": {
            "count": 27,
            "pct": 51.92307692307692
          },
          "official_zxe": {
            "count": 18,
            "pct": 34.61538461538461
          },
          "grasp_contact_ok": {
            "count": 42,
            "pct": 80.76923076923077
          },
          "retract_contact_ok": {
            "count": 42,
            "pct": 80.76923076923077
          }
        },
        "failure_buckets": {
          "success": 9,
          "physical_grasp_slip": 3,
          "retrieval_plan_fail": 9,
          "retrieval_collision": 19,
          "approach_plan_fail": 0,
          "approach_collision": 12,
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
          "build_med_ms": 271.2757375,
          "ik_med_ms": 0.0,
          "plan_med_ms": 1615.555707,
          "total_wall_med_ms": 1893.567538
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
        "build": 15083.381877,
        "ik": 0.0,
        "plan": 109725.707335
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 26.6784825,
          "ik_med_ms": 0.0,
          "plan_med_ms": 3096.2943914999996,
          "total_wall_med_ms": 3121.9311115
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
            "count": 2,
            "pct": 3.8461538461538463
          },
          "pure_retrieval_ok": {
            "count": 0,
            "pct": 0.0
          },
          "app_gt_mesh_col": {
            "count": 2,
            "pct": 3.8461538461538463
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
            "count": 1,
            "pct": 1.9230769230769231
          },
          "retract_contact_ok": {
            "count": 1,
            "pct": 1.9230769230769231
          }
        },
        "failure_buckets": {
          "success": 0,
          "physical_grasp_slip": 0,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 0,
          "approach_plan_fail": 50,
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
          "build_med_ms": 26.6784825,
          "ik_med_ms": 0.0,
          "plan_med_ms": 3096.2943914999996,
          "total_wall_med_ms": 3121.9311115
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
        "build": 1623.507394,
        "ik": 0.0,
        "plan": 169143.62883100004
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 111.775318,
          "ik_med_ms": 0.0,
          "plan_med_ms": 3053.342129,
          "total_wall_med_ms": 3160.6388925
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
            "count": 2,
            "pct": 3.8461538461538463
          },
          "pure_retrieval_ok": {
            "count": 0,
            "pct": 0.0
          },
          "app_gt_mesh_col": {
            "count": 2,
            "pct": 3.8461538461538463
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
            "count": 1,
            "pct": 1.9230769230769231
          },
          "retract_contact_ok": {
            "count": 1,
            "pct": 1.9230769230769231
          }
        },
        "failure_buckets": {
          "success": 0,
          "physical_grasp_slip": 0,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 0,
          "approach_plan_fail": 50,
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
          "build_med_ms": 111.775318,
          "ik_med_ms": 0.0,
          "plan_med_ms": 3053.342129,
          "total_wall_med_ms": 3160.6388925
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
        "build": 6556.303318999999,
        "ik": 0.0,
        "plan": 167433.26746400003
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 137.5537985,
          "ik_med_ms": 0.0,
          "plan_med_ms": 3166.287246,
          "total_wall_med_ms": 3291.6507149999998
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
            "count": 0,
            "pct": 0.0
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
          "physical_grasp_slip": 0,
          "retrieval_plan_fail": 0,
          "retrieval_collision": 0,
          "approach_plan_fail": 52,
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
          "build_med_ms": 137.5537985,
          "ik_med_ms": 0.0,
          "plan_med_ms": 3166.287246,
          "total_wall_med_ms": 3291.6507149999998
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
        "build": 8460.655949,
        "ik": 0.0,
        "plan": 168245.31507300003
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 43.6238535,
          "ik_med_ms": 662.2771775,
          "plan_med_ms": 6670.2773685,
          "total_wall_med_ms": 7372.4402705
        },
        "notes": "Exclusive RTX 4090 Track A neural motion planner: Neural MP (IROS 2025) with TTO + in-hand retrieval."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 6,
          "pct": 12.0,
          "denominator": 50
        },
        "strict_cf_success": {
          "count": 3,
          "pct": 6.25,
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
            "count": 4,
            "pct": 7.6923076923076925
          },
          "pure_approach_ok": {
            "count": 43,
            "pct": 82.6923076923077
          },
          "pure_retrieval_ok": {
            "count": 38,
            "pct": 73.07692307692308
          },
          "app_gt_mesh_col": {
            "count": 32,
            "pct": 61.53846153846154
          },
          "ret_gt_mesh_col": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "official_zxe": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "grasp_contact_ok": {
            "count": 20,
            "pct": 38.46153846153846
          },
          "retract_contact_ok": {
            "count": 19,
            "pct": 36.53846153846154
          }
        },
        "failure_buckets": {
          "success": 4,
          "physical_grasp_slip": 0,
          "retrieval_plan_fail": 1,
          "retrieval_collision": 5,
          "approach_plan_fail": 9,
          "approach_collision": 33,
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
          "build_med_ms": 43.6238535,
          "ik_med_ms": 662.2771775,
          "plan_med_ms": 6670.2773685,
          "total_wall_med_ms": 7372.4402705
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
        "build": 2423.330861,
        "ik": 34785.57723600001,
        "plan": 347708.22600200004
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 163.88708350000002,
          "ik_med_ms": 636.9257210000001,
          "plan_med_ms": 5968.272667499999,
          "total_wall_med_ms": 7175.858344
        },
        "notes": "Exclusive RTX 4090 Track A neural motion planner: Neural MP (IROS 2025) with TTO + in-hand retrieval."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 3,
          "pct": 6.0,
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
            "count": 3,
            "pct": 5.769230769230769
          },
          "strict_cf_success": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "pure_approach_ok": {
            "count": 41,
            "pct": 78.84615384615384
          },
          "pure_retrieval_ok": {
            "count": 35,
            "pct": 67.3076923076923
          },
          "app_gt_mesh_col": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "ret_gt_mesh_col": {
            "count": 33,
            "pct": 63.46153846153846
          },
          "official_zxe": {
            "count": 3,
            "pct": 5.769230769230769
          },
          "grasp_contact_ok": {
            "count": 16,
            "pct": 30.76923076923077
          },
          "retract_contact_ok": {
            "count": 15,
            "pct": 28.846153846153847
          }
        },
        "failure_buckets": {
          "success": 1,
          "physical_grasp_slip": 0,
          "retrieval_plan_fail": 1,
          "retrieval_collision": 7,
          "approach_plan_fail": 11,
          "approach_collision": 32,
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
              "count": 2,
              "pct": 9.090909090909092
            },
            "strict_cf": {
              "count": 1,
              "pct": 4.545454545454546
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
          "build_med_ms": 163.88708350000002,
          "ik_med_ms": 636.9257210000001,
          "plan_med_ms": 5968.272667499999,
          "total_wall_med_ms": 7175.858344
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
        "build": 9628.015320999999,
        "ik": 34597.51322999999,
        "plan": 334704.8370119999
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 135.171686,
          "ik_med_ms": 676.4613850000001,
          "plan_med_ms": 6631.573256,
          "total_wall_med_ms": 7540.4187425
        },
        "notes": "Exclusive RTX 4090 Track A neural motion planner: Neural MP (IROS 2025) with TTO + in-hand retrieval."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 8,
          "pct": 16.0,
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
            "count": 9,
            "pct": 17.307692307692307
          },
          "strict_cf_success": {
            "count": 1,
            "pct": 1.9230769230769231
          },
          "pure_approach_ok": {
            "count": 36,
            "pct": 69.23076923076923
          },
          "pure_retrieval_ok": {
            "count": 33,
            "pct": 63.46153846153846
          },
          "app_gt_mesh_col": {
            "count": 20,
            "pct": 38.46153846153846
          },
          "ret_gt_mesh_col": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "official_zxe": {
            "count": 8,
            "pct": 15.384615384615385
          },
          "grasp_contact_ok": {
            "count": 20,
            "pct": 38.46153846153846
          },
          "retract_contact_ok": {
            "count": 19,
            "pct": 36.53846153846154
          }
        },
        "failure_buckets": {
          "success": 1,
          "physical_grasp_slip": 0,
          "retrieval_plan_fail": 1,
          "retrieval_collision": 13,
          "approach_plan_fail": 16,
          "approach_collision": 21,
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
              "count": 0,
              "pct": 0.0
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 4,
              "pct": 18.181818181818183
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
              "count": 0,
              "pct": 0.0
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 135.171686,
          "ik_med_ms": 676.4613850000001,
          "plan_med_ms": 6631.573256,
          "total_wall_med_ms": 7540.4187425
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
        "build": 8423.114615,
        "ik": 34991.293836,
        "plan": 320300.01479600003
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 147.265841,
          "ik_med_ms": 1452.62,
          "plan_med_ms": 1579.52566,
          "total_wall_med_ms": 3289.6257855
        },
        "notes": "Exclusive RTX 4090 Track A baseline: C++ OMPL BIT* asymptotically optimal planner."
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
            "count": 42,
            "pct": 80.76923076923077
          },
          "pure_retrieval_ok": {
            "count": 18,
            "pct": 34.61538461538461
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
            "count": 15,
            "pct": 28.846153846153847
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
          "success": 10,
          "physical_grasp_slip": 4,
          "retrieval_plan_fail": 16,
          "retrieval_collision": 6,
          "approach_plan_fail": 10,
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
          "build_med_ms": 147.265841,
          "ik_med_ms": 1452.62,
          "plan_med_ms": 1579.52566,
          "total_wall_med_ms": 3289.6257855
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
        "build": 11989.315879000003,
        "ik": 76610.942,
        "plan": 98826.089954
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 401.2953785,
          "ik_med_ms": 1493.6305,
          "plan_med_ms": 1029.7754285,
          "total_wall_med_ms": 3173.2633290000003
        },
        "notes": "Exclusive RTX 4090 Track A baseline: C++ OMPL BIT* asymptotically optimal planner."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 24,
          "pct": 48.0,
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
            "count": 24,
            "pct": 46.15384615384615
          },
          "strict_cf_success": {
            "count": 22,
            "pct": 42.30769230769231
          },
          "pure_approach_ok": {
            "count": 43,
            "pct": 82.6923076923077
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
            "count": 22,
            "pct": 42.30769230769231
          },
          "grasp_contact_ok": {
            "count": 37,
            "pct": 71.15384615384616
          },
          "retract_contact_ok": {
            "count": 38,
            "pct": 73.07692307692308
          }
        },
        "failure_buckets": {
          "success": 22,
          "physical_grasp_slip": 6,
          "retrieval_plan_fail": 12,
          "retrieval_collision": 3,
          "approach_plan_fail": 9,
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
          "build_med_ms": 401.2953785,
          "ik_med_ms": 1493.6305,
          "plan_med_ms": 1029.7754285,
          "total_wall_med_ms": 3173.2633290000003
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
        "build": 28756.670929999993,
        "ik": 76863.178,
        "plan": 60306.645078000016
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 241.860788,
          "ik_med_ms": 1419.0725,
          "plan_med_ms": 1157.810211,
          "total_wall_med_ms": 2974.919487
        },
        "notes": "Exclusive RTX 4090 Track A baseline: C++ OMPL BIT* asymptotically optimal planner."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 22,
          "pct": 44.0,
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
            "count": 23,
            "pct": 44.23076923076923
          },
          "strict_cf_success": {
            "count": 12,
            "pct": 23.076923076923077
          },
          "pure_approach_ok": {
            "count": 44,
            "pct": 84.61538461538461
          },
          "pure_retrieval_ok": {
            "count": 25,
            "pct": 48.07692307692308
          },
          "app_gt_mesh_col": {
            "count": 4,
            "pct": 7.6923076923076925
          },
          "ret_gt_mesh_col": {
            "count": 12,
            "pct": 23.076923076923077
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
          "success": 12,
          "physical_grasp_slip": 4,
          "retrieval_plan_fail": 13,
          "retrieval_collision": 11,
          "approach_plan_fail": 8,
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
              "count": 9,
              "pct": 40.90909090909091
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
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 241.860788,
          "ik_med_ms": 1419.0725,
          "plan_med_ms": 1157.810211,
          "total_wall_med_ms": 2974.919487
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
        "build": 19113.964263000005,
        "ik": 75885.028,
        "plan": 84615.97469900001
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 138.21218,
          "ik_med_ms": 1446.8964999999998,
          "plan_med_ms": 997.4773865,
          "total_wall_med_ms": 2667.026691
        },
        "notes": "Exclusive RTX 4090 Track A baseline: C++ OMPL RRT-Connect + FCL/5mm voxel."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 28,
          "pct": 56.0,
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
            "count": 29,
            "pct": 55.76923076923077
          },
          "strict_cf_success": {
            "count": 13,
            "pct": 25.0
          },
          "pure_approach_ok": {
            "count": 48,
            "pct": 92.3076923076923
          },
          "pure_retrieval_ok": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "app_gt_mesh_col": {
            "count": 11,
            "pct": 21.153846153846153
          },
          "ret_gt_mesh_col": {
            "count": 15,
            "pct": 28.846153846153847
          },
          "official_zxe": {
            "count": 28,
            "pct": 53.84615384615385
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
          "success": 13,
          "physical_grasp_slip": 6,
          "retrieval_plan_fail": 7,
          "retrieval_collision": 11,
          "approach_plan_fail": 4,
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
              "count": 13,
              "pct": 59.09090909090909
            },
            "strict_cf": {
              "count": 7,
              "pct": 31.818181818181817
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 8,
              "pct": 44.44444444444444
            },
            "strict_cf": {
              "count": 2,
              "pct": 11.11111111111111
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 138.21218,
          "ik_med_ms": 1446.8964999999998,
          "plan_med_ms": 997.4773865,
          "total_wall_med_ms": 2667.026691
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
        "build": 8401.041541,
        "ik": 75729.93899999998,
        "plan": 116963.3923
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 402.275716,
          "ik_med_ms": 1429.5349999999999,
          "plan_med_ms": 88.10150300000001,
          "total_wall_med_ms": 2174.9667225000003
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
          "count": 25,
          "pct": 52.083333333333336,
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
            "count": 27,
            "pct": 51.92307692307692
          },
          "pure_approach_ok": {
            "count": 46,
            "pct": 88.46153846153847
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
            "count": 9,
            "pct": 17.307692307692307
          },
          "official_zxe": {
            "count": 34,
            "pct": 65.38461538461539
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
          "success": 27,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 4,
          "retrieval_collision": 10,
          "approach_plan_fail": 6,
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
              "count": 5,
              "pct": 62.5
            }
          },
          "on_shelf": {
            "n": 22,
            "official": {
              "count": 15,
              "pct": 68.18181818181819
            },
            "strict_cf": {
              "count": 15,
              "pct": 68.18181818181819
            }
          },
          "in_basket": {
            "n": 18,
            "official": {
              "count": 10,
              "pct": 55.55555555555556
            },
            "strict_cf": {
              "count": 4,
              "pct": 22.22222222222222
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 402.275716,
          "ik_med_ms": 1429.5349999999999,
          "plan_med_ms": 88.10150300000001,
          "total_wall_med_ms": 2174.9667225000003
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
        "build": 26399.286595999994,
        "ik": 75671.688,
        "plan": 35593.639660999994
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 195.08880549999998,
          "ik_med_ms": 1455.9285,
          "plan_med_ms": 384.97159999999997,
          "total_wall_med_ms": 2381.9981345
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
          "count": 12,
          "pct": 25.0,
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
            "count": 12,
            "pct": 23.076923076923077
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
            "count": 7,
            "pct": 13.461538461538462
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
            "count": 39,
            "pct": 75.0
          },
          "retract_contact_ok": {
            "count": 39,
            "pct": 75.0
          }
        },
        "failure_buckets": {
          "success": 12,
          "physical_grasp_slip": 4,
          "retrieval_plan_fail": 9,
          "retrieval_collision": 16,
          "approach_plan_fail": 4,
          "approach_collision": 7,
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
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 195.08880549999998,
          "ik_med_ms": 1455.9285,
          "plan_med_ms": 384.97159999999997,
          "total_wall_med_ms": 2381.9981345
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
        "build": 18607.741028999997,
        "ik": 76638.95999999999,
        "plan": 39747.499658000015
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 197.6461325,
          "ik_med_ms": 221.107,
          "plan_med_ms": 77.395298,
          "total_wall_med_ms": 531.2811635
        },
        "notes": "Exclusive RTX 4090 Track A baseline: SIMD-vectorized VAMP FCIT*."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 16,
          "pct": 32.0,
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
            "count": 17,
            "pct": 32.69230769230769
          },
          "strict_cf_success": {
            "count": 13,
            "pct": 25.0
          },
          "pure_approach_ok": {
            "count": 45,
            "pct": 86.53846153846153
          },
          "pure_retrieval_ok": {
            "count": 18,
            "pct": 34.61538461538461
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
            "count": 15,
            "pct": 28.846153846153847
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
          "success": 13,
          "physical_grasp_slip": 6,
          "retrieval_plan_fail": 12,
          "retrieval_collision": 4,
          "approach_plan_fail": 7,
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
          "build_med_ms": 197.6461325,
          "ik_med_ms": 221.107,
          "plan_med_ms": 77.395298,
          "total_wall_med_ms": 531.2811635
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
        "build": 11321.795371000004,
        "ik": 11919.753999999999,
        "plan": 12639.222003000003
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 235.5751115,
          "ik_med_ms": 216.982,
          "plan_med_ms": 70.08634649999999,
          "total_wall_med_ms": 543.3951985000001
        },
        "notes": "Exclusive RTX 4090 Track A baseline: SIMD-vectorized VAMP FCIT*."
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
            "count": 15,
            "pct": 28.846153846153847
          },
          "pure_approach_ok": {
            "count": 45,
            "pct": 86.53846153846153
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
            "count": 2,
            "pct": 3.8461538461538463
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
            "count": 32,
            "pct": 61.53846153846154
          }
        },
        "failure_buckets": {
          "success": 15,
          "physical_grasp_slip": 6,
          "retrieval_plan_fail": 11,
          "retrieval_collision": 3,
          "approach_plan_fail": 7,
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
              "count": 2,
              "pct": 11.11111111111111
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 235.5751115,
          "ik_med_ms": 216.982,
          "plan_med_ms": 70.08634649999999,
          "total_wall_med_ms": 543.3951985000001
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
        "build": 13442.704508999997,
        "ik": 11917.578999999998,
        "plan": 11944.402933
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 219.357423,
          "ik_med_ms": 220.8375,
          "plan_med_ms": 57.259712500000006,
          "total_wall_med_ms": 527.751339
        },
        "notes": "Exclusive RTX 4090 Track A baseline: SIMD-vectorized VAMP FCIT*."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 20,
          "pct": 40.0,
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
            "count": 20,
            "pct": 38.46153846153846
          },
          "strict_cf_success": {
            "count": 12,
            "pct": 23.076923076923077
          },
          "pure_approach_ok": {
            "count": 45,
            "pct": 86.53846153846153
          },
          "pure_retrieval_ok": {
            "count": 28,
            "pct": 53.84615384615385
          },
          "app_gt_mesh_col": {
            "count": 11,
            "pct": 21.153846153846153
          },
          "ret_gt_mesh_col": {
            "count": 14,
            "pct": 26.923076923076923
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
          "success": 12,
          "physical_grasp_slip": 3,
          "retrieval_plan_fail": 9,
          "retrieval_collision": 10,
          "approach_plan_fail": 7,
          "approach_collision": 11,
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
              "count": 8,
              "pct": 36.36363636363637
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
              "count": 1,
              "pct": 5.555555555555555
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 219.357423,
          "ik_med_ms": 220.8375,
          "plan_med_ms": 57.259712500000006,
          "total_wall_med_ms": 527.751339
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
        "build": 12473.244320000007,
        "ik": 11954.914999999995,
        "plan": 8291.448274000002
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 213.98843,
          "ik_med_ms": 213.341,
          "plan_med_ms": 72.7811485,
          "total_wall_med_ms": 493.261588
        },
        "notes": "Exclusive RTX 4090 Track A baseline: SIMD-vectorized KavrakiLab VAMP RRT-Connect."
      },
      "adjusted_scores": {
        "official_success": {
          "count": 20,
          "pct": 40.0,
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
            "count": 21,
            "pct": 40.38461538461539
          },
          "strict_cf_success": {
            "count": 17,
            "pct": 32.69230769230769
          },
          "pure_approach_ok": {
            "count": 46,
            "pct": 88.46153846153847
          },
          "pure_retrieval_ok": {
            "count": 24,
            "pct": 46.15384615384615
          },
          "app_gt_mesh_col": {
            "count": 9,
            "pct": 17.307692307692307
          },
          "ret_gt_mesh_col": {
            "count": 5,
            "pct": 9.615384615384615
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
            "count": 34,
            "pct": 65.38461538461539
          }
        },
        "failure_buckets": {
          "success": 17,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 10,
          "retrieval_collision": 5,
          "approach_plan_fail": 6,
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
              "count": 11,
              "pct": 50.0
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
              "count": 3,
              "pct": 16.666666666666668
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 213.98843,
          "ik_med_ms": 213.341,
          "plan_med_ms": 72.7811485,
          "total_wall_med_ms": 493.261588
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
        "build": 11625.03149,
        "ik": 11736.574,
        "plan": 4258.7057190000005
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
        "hardware": {
          "gpu": "NVIDIA GeForce RTX 4090",
          "cpu": "AMD EPYC 7352 24-Core Processor",
          "num_threads": 48,
          "ram_gb": 251.5
        },
        "fairness_declaration": {
          "online_ik_included": true,
          "zero_scene_cache": true,
          "partial_pc_no_gt_access": false,
          "fixed_eval_client_version": "fetchbench-protocol==2.0.0"
        },
        "timing_breakdown_ms": {
          "build_med_ms": 233.3623695,
          "ik_med_ms": 214.351,
          "plan_med_ms": 67.4868905,
          "total_wall_med_ms": 553.3314614999999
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
          "count": 17,
          "pct": 35.416666666666664,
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
            "count": 19,
            "pct": 36.53846153846154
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
            "count": 7,
            "pct": 13.461538461538462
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
            "count": 34,
            "pct": 65.38461538461539
          },
          "retract_contact_ok": {
            "count": 33,
            "pct": 63.46153846153846
          }
        },
        "failure_buckets": {
          "success": 19,
          "physical_grasp_slip": 6,
          "retrieval_plan_fail": 9,
          "retrieval_collision": 5,
          "approach_plan_fail": 6,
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
              "count": 3,
              "pct": 16.666666666666668
            }
          }
        },
        "timing_breakdown_ms": {
          "build_med_ms": 233.3623695,
          "ik_med_ms": 214.351,
          "plan_med_ms": 67.4868905,
          "total_wall_med_ms": 553.3314614999999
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
        "build": 13459.033470999997,
        "ik": 11748.647999999997,
        "plan": 4421.5754719999995
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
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
        "date": "2026-12-13",
        "verification_tier": "tier1_docker_reproduced",
        "budget_tier": "official_60s",
        "timeout_s": 60,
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
          "build_med_ms": 205.7553395,
          "ik_med_ms": 219.316,
          "plan_med_ms": 47.239314500000006,
          "total_wall_med_ms": 478.0009575
        },
        "notes": "Exclusive RTX 4090 Track A baseline: SIMD-vectorized KavrakiLab VAMP RRT-Connect."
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
            "count": 24,
            "pct": 46.15384615384615
          },
          "strict_cf_success": {
            "count": 13,
            "pct": 25.0
          },
          "pure_approach_ok": {
            "count": 46,
            "pct": 88.46153846153847
          },
          "pure_retrieval_ok": {
            "count": 31,
            "pct": 59.61538461538461
          },
          "app_gt_mesh_col": {
            "count": 7,
            "pct": 13.461538461538462
          },
          "ret_gt_mesh_col": {
            "count": 16,
            "pct": 30.76923076923077
          },
          "official_zxe": {
            "count": 21,
            "pct": 40.38461538461539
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
          "success": 13,
          "physical_grasp_slip": 5,
          "retrieval_plan_fail": 7,
          "retrieval_collision": 14,
          "approach_plan_fail": 6,
          "approach_collision": 7,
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
          "build_med_ms": 205.7553395,
          "ik_med_ms": 219.316,
          "plan_med_ms": 47.239314500000006,
          "total_wall_med_ms": 478.0009575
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
        "build": 13165.663041999998,
        "ik": 11719.578,
        "plan": 2495.3419029999986
      },
      "audit": "trajectory_cpu",
      "pack_verified": true,
      "attestation": {
        "key_id": "maintainer-2026-v2",
        "signed_on": "2026-12-14",
        "reproduction_url": "https://github.com/ZhouYixuanRobtic/fetchbench-leaderboard/releases/tag/v2.0-rtx4090-evidence",
        "hidden_tier2": false
      }
    }
  ]
};
