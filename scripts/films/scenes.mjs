// Every frame in the gallery films comes from content/screens.json.
// A number is the position of a capture in that project's list, starting at 1.
// "zoom" is the pair of close-up views used in the case study film: x, y, scale.
export const films = {
  "cloud-native-self-healing": {
    kind: "window",
    main: [1, 2, 4],
    study: 1,
    zoom: [
      [0.36, 0.3, 1.75],
      [0.62, 0.55, 1.75],
    ],
  },
  tixflow: {
    kind: "scene",
    main: [1, 5, 3],
    study: 2,
    zoom: [
      [0.36, 0.42, 1.7],
      [0.68, 0.3, 1.7],
    ],
  },
  xbrainofficial: {
    kind: "scene",
    main: [1, 3, 2],
    study: 2,
    zoom: [
      [0.4, 0.45, 1.5],
      [0.62, 0.6, 1.9],
    ],
  },
  "ai-image-detection-platform": {
    kind: "window",
    main: [1, 2],
    front: [3],
    study: 1,
    zoom: [
      [0.4, 0.4, 1.6],
      [0.62, 0.62, 1.6],
    ],
  },
  "soroban-smartcontract": {
    kind: "window",
    main: [1, 2],
    study: 2,
    zoom: [
      [0.38, 0.62, 1.5],
      [0.62, 0.8, 1.7],
    ],
  },
  driveiq: {
    kind: "window",
    main: [1, 3],
    front: [2],
    study: 1,
    zoom: [
      [0.42, 0.7, 1.5],
      [0.68, 0.72, 1.6],
    ],
  },
  cotyphu: {
    kind: "scene",
    main: [1, 3, 2],
    study: 3,
    zoom: [
      [0.36, 0.42, 1.35],
      [0.52, 0.7, 1.8],
    ],
  },
  "ai-assistant-da-nang": {
    kind: "phones",
    main: [3, 2],
    back: 1,
    study: 1,
    zoom: [
      [0.45, 0.3, 1.5],
      [0.55, 0.72, 1.6],
    ],
  },
  "instacart-data-warehouse": {
    kind: "window",
    main: [1, 2, 4],
    study: 2,
    zoom: [
      [0.42, 0.45, 1.5],
      [0.66, 0.6, 1.6],
    ],
  },
  demouiux: {
    kind: "phones",
    main: [2, 3, 4],
    study: 1,
    zoom: [
      [0.45, 0.25, 1.4],
      [0.55, 0.65, 1.5],
    ],
  },
  keyhub: {
    kind: "scene",
    main: [1, 2, 3],
    study: 2,
    zoom: [
      [0.4, 0.48, 1.4],
      [0.58, 0.5, 1.9],
    ],
  },
  "nixos-config": {
    kind: "scene",
    main: [1, 3, 2],
    study: 2,
    zoom: [
      [0.5, 0.35, 1.45],
      [0.6, 0.6, 1.6],
    ],
  },
};
