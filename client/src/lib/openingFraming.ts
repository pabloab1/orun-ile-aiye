export type OpeningVector3 = [number, number, number];

export const ileAyeOpeningCamera: { position: OpeningVector3; lookAt: OpeningVector3 } = {
  position: [0, -0.05, 1.45],
  lookAt: [0, -1.02, -1.45],
};

export const ileAyeDustField: {
  position: OpeningVector3;
  scale: OpeningVector3;
  count: number;
  size: number;
  riseDistance: number;
  riseSpeed: number;
} = {
  position: [0, -1.1, -0.7],
  scale: [7.4, 1.05, 5.8],
  count: 820,
  size: 1.35,
  riseDistance: 0.52,
  riseSpeed: 0.065,
};

export const ileAyeGroundDust: { position: OpeningVector3; scale: OpeningVector3; count: number; size: number } = {
  position: [0, -1.17, -0.42],
  scale: [6.9, 0.34, 4.6],
  count: 280,
  size: 2.1,
};
