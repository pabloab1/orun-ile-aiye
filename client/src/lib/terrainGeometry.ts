import * as THREE from "three";
import { ileAyeTerrainTreatment } from "./terrainTreatment";

const simplexGradients: Array<[number, number]> = [
  [1, 1], [-1, 1], [1, -1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1],
];

function simplexGradientIndex(x: number, y: number) {
  let value = (x * 374761393 + y * 668265263) | 0;
  value = (value ^ (value >>> 13)) * 1274126177;
  return Math.abs(value ^ (value >>> 16)) % simplexGradients.length;
}

export function simplexNoise2D(xin: number, yin: number) {
  const skew = (xin + yin) * 0.3660254037844386;
  const i = Math.floor(xin + skew);
  const j = Math.floor(yin + skew);
  const unskew = (i + j) * 0.21132486540518713;
  const x0 = xin - (i - unskew);
  const y0 = yin - (j - unskew);
  const i1 = x0 > y0 ? 1 : 0;
  const j1 = x0 > y0 ? 0 : 1;
  const x1 = x0 - i1 + 0.21132486540518713;
  const y1 = y0 - j1 + 0.21132486540518713;
  const x2 = x0 - 1 + 0.42264973081037427;
  const y2 = y0 - 1 + 0.42264973081037427;
  const corners: Array<[number, number, number, number]> = [[x0, y0, i, j], [x1, y1, i + i1, j + j1], [x2, y2, i + 1, j + 1]];

  return corners.reduce((sum, [x, y, gridX, gridY]) => {
    const radius = 0.5 - x * x - y * y;
    if (radius < 0) return sum;
    const [gradientX, gradientY] = simplexGradients[simplexGradientIndex(gridX, gridY)];
    const weight = radius * radius * radius * radius;
    return sum + weight * (gradientX * x + gradientY * y);
  }, 0) * 70;
}

export function buildIleAyeTerrainGeometry() {
  const plane = new THREE.PlaneGeometry(18, 16, 112, 112);
  const positions = plane.attributes.position;
  const colors: number[] = [];
  const shadowedEarth = new THREE.Color(ileAyeTerrainTreatment.shadowColor);
  const midEarth = new THREE.Color(ileAyeTerrainTreatment.midColor);
  const sunlitEarth = new THREE.Color(ileAyeTerrainTreatment.lightColor);
  const terrainColor = new THREE.Color();

  for (let index = 0; index < positions.count; index += 1) {
    const x = positions.getX(index);
    const z = positions.getY(index);
    const broadContour = simplexNoise2D(x * 0.15, z * 0.15) * ileAyeTerrainTreatment.broadAmplitude;
    const midContour = simplexNoise2D(x * 0.48 + 13.4, z * 0.48 - 4.1) * ileAyeTerrainTreatment.midAmplitude;
    const fineTexture = simplexNoise2D(x * 1.22 - 8.2, z * 1.22 + 5.6) * ileAyeTerrainTreatment.fineAmplitude;
    const elevation = broadContour + midContour + fineTexture;
    positions.setZ(index, elevation);

    const earthValue = THREE.MathUtils.clamp(0.42 + elevation * 0.86, 0.1, 0.76);
    terrainColor.lerpColors(shadowedEarth, midEarth, THREE.MathUtils.clamp(earthValue * 1.52, 0, 1));
    terrainColor.lerp(sunlitEarth, THREE.MathUtils.smoothstep(earthValue, 0.58, 0.76));
    colors.push(terrainColor.r, terrainColor.g, terrainColor.b);
  }

  plane.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  plane.computeVertexNormals();
  plane.computeBoundingBox();
  return plane;
}

export function getTerrainHeightRange(geometry: THREE.BufferGeometry) {
  const positions = geometry.getAttribute("position") as THREE.BufferAttribute;
  let min = Number.POSITIVE_INFINITY;
  let max = Number.NEGATIVE_INFINITY;
  for (let index = 0; index < positions.count; index += 1) {
    const height = positions.getZ(index);
    min = Math.min(min, height);
    max = Math.max(max, height);
  }
  return { min, max, range: max - min };
}
