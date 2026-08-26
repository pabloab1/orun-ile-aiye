export function getResponsiveCameraFov(width: number, height: number) {
  const aspect = height > 0 ? width / height : 1;
  return width < 700 && aspect < 0.85 ? 58 : 48;
}
