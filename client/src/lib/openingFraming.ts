export type OpeningVector3 = [number, number, number];

export const ileAyeOpeningCamera: { position: OpeningVector3; lookAt: OpeningVector3 } = {
  position: [0, 0.15, 2.6],
  lookAt: [0, -0.95, -1.55],
};

export const ileAyeDustField: {
  position: OpeningVector3;
  scale: OpeningVector3;
  count: number;
  size: number;
  riseDistance: number;
  riseSpeed: number;
} = {
  position: [0, -0.96, -1.8],
  scale: [10.2, 2.1, 8.2],
  count: 650,
  size: 1.65,
  riseDistance: 0.72,
  riseSpeed: 0.065,
};
