export function calculateSelectedIndex(rotation: number, totalSlices: number): number {
  const TWO_PI = 2 * Math.PI;
  const normalized = (TWO_PI - (rotation % TWO_PI) + Math.PI / 2) % TWO_PI;
  const arc = TWO_PI / totalSlices;
  return Math.floor(normalized / arc) % totalSlices;
}
