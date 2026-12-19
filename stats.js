window.GIF_STATS = {
 "allocation_random": {
  "T-UNet (ours)": {
   "inference_s": 0.308,
   "mission_s": 56.1,
   "distance": 607.4
  },
  "A*": {
   "inference_s": 12.968,
   "mission_s": 68.7,
   "distance": 607.4
  },
  "Euclidean": {
   "inference_s": 0.0,
   "mission_s": 55.8,
   "distance": 607.4
  }
 },
 "allocation_dense0.25": {
  "T-UNet (ours)": {
   "inference_s": 0.236,
   "mission_s": 52.8,
   "distance": 564.1
  },
  "A*": {
   "inference_s": 47.635,
   "mission_s": 96.7,
   "distance": 563.9
  },
  "Euclidean": {
   "inference_s": 0.0,
   "mission_s": 55.6,
   "distance": 563.9
  }
 },
 "allocation_wall": {
  "T-UNet (ours)": {
   "inference_s": 0.244,
   "mission_s": 76.0,
   "distance": 735.3
  },
  "A*": {
   "inference_s": 22.832,
   "mission_s": 98.6,
   "distance": 734.4
  },
  "Euclidean": {
   "inference_s": 0.0,
   "mission_s": 105.7,
   "distance": 802.0
  }
 },
 "allocation_maze-cw4": {
  "T-UNet (ours)": {
   "inference_s": 0.289,
   "mission_s": 198.2,
   "distance": 1881.2
  },
  "A*": {
   "inference_s": 654.323,
   "mission_s": 831.4,
   "distance": 1860.0
  },
  "Euclidean": {
   "inference_s": 0.0,
   "mission_s": 399.3,
   "distance": 3073.5
  }
 },
 "allocation_warehouse": {
  "T-UNet (ours)": {
   "inference_s": 0.242,
   "mission_s": 55.7,
   "distance": 455.0
  },
  "A*": {
   "inference_s": 61.141,
   "mission_s": 116.6,
   "distance": 455.0
  },
  "Euclidean": {
   "inference_s": 0.0,
   "mission_s": 51.8,
   "distance": 468.3
  }
 },
 "field_random": {
  "mean_error": 0.0,
  "error_pct": 0.0
 },
 "field_dense": {
  "mean_error": 0.68,
  "error_pct": 1.2
 },
 "field_wall": {
  "mean_error": 0.36,
  "error_pct": 0.8
 },
 "field_maze": {
  "mean_error": 47.62,
  "error_pct": 17.1
 },
 "field_warehouse": {
  "mean_error": 0.69,
  "error_pct": 1.3
 },
 "dynamic": {
  "T-UNet": {
   "mission_s": 77.1,
   "reallocations": 8,
   "compute_s": 0.7
  },
  "A* (MRTPP)": {
   "mission_s": 99.2,
   "reallocations": 8,
   "compute_s": 49.3
  }
 },
 "partial": {
  "Search on known map (unknown = free)": {
   "distance": 580.1,
   "gap_pct": 2.9,
   "makespan_s": 82.2
  },
  "T-UNet-P (ours)": {
   "distance": 565.1,
   "gap_pct": 0.3,
   "makespan_s": 61.0
  },
  "oracle": {
   "distance": 563.7,
   "makespan_s": 55.0
  },
  "seen_pct": 75
 }
};
