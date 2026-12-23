import type { Point } from "./viewport.js";
export type { Point };

export type Direction = "right" | "left" | "up" | "down";
export interface WireShape { from?: Direction; to?: Direction; curvature?: number; minHandle?: number }

export function wirePath(a: Point, b: Point, shape?: WireShape): string;
export function anchorOf(
  element: Element,
  toWorld: (clientX: number, clientY: number) => Point,
  options?: { side?: "right" | "left" | "top" | "bottom" | "center"; offset?: number },
): Point;

export interface Wires<E = unknown> {
  set(id: string, options: { from: E; to: E; className?: string; shape?: WireShape; title?: string }): Wires<E>;
  delete(id: string): Wires<E>;
  has(id: string): boolean;
  ids(): string[];
  element(id: string): SVGPathElement | undefined;
  retain(keep: Iterable<string>): Wires<E>;
  update(): Wires<E>;
  schedule(): Wires<E>;
  clear(): Wires<E>;
}
export function createWires<E = Point>(options: {
  svg: SVGSVGElement;
  resolve?: (endpoint: E) => Point | undefined;
  schedule?: (fn: () => void) => void;
}): Wires<E>;

export function connectDrag<T = unknown>(options: {
  svg: SVGSVGElement;
  from: Point;
  event: PointerEvent;
  toWorld: (clientX: number, clientY: number) => Point;
  hitTest?: (clientX: number, clientY: number) => T | undefined;
  onConnect?: (target: T, point: Point) => void;
  onDrop?: (point: Point) => void;
  onCancel?: () => void;
  onHover?: (target: T | undefined) => void;
  shape?: WireShape;
  className?: string;
}): { cancel(): void };
