export type Point = { x: number; y: number; z: number };
export type Camera = {
  yaw: number;
  pitch: number;
  zoom: number;
  dx: number;
  dy: number;
};
export const initialCamera: Camera = {
  yaw: 0.18,
  pitch: -0.12,
  zoom: 1,
  dx: 0,
  dy: 0,
};
export function sphere(index: number, count: number): Point {
  const y = 1 - (2 * (index + 0.5)) / count;
  const radius = Math.sqrt(1 - y * y),
    angle = index * Math.PI * (3 - Math.sqrt(5));
  return {
    x: Math.cos(angle) * radius * 260,
    y: y * 210,
    z: Math.sin(angle) * radius * 230,
  };
}
export function project(p: Point, c: Camera, three: boolean) {
  const x = p.x * Math.cos(c.yaw) + p.z * Math.sin(c.yaw);
  const depth = p.z * Math.cos(c.yaw) - p.x * Math.sin(c.yaw);
  const y = p.y * Math.cos(c.pitch) - depth * Math.sin(c.pitch);
  const z = three ? depth * Math.cos(c.pitch) + p.y * Math.sin(c.pitch) : 0;
  const k = three ? 660 / (660 - z) : 1;
  return {
    x: (three ? x : p.x) * k * c.zoom + c.dx,
    y: (three ? y : p.y) * k * c.zoom + c.dy,
    z,
    k,
  };
}
