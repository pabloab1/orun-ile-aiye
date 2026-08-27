export function advanceLoadingProgress(current: number, target: number, deltaSeconds: number, rate = 4.2) {
  const safeDelta = Math.max(0, Math.min(deltaSeconds, 0.08));
  const next = current + ((target - current) * (1 - Math.exp(-rate * safeDelta)));
  return Math.abs(target - next) < 0.12 ? target : next;
}
