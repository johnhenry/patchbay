# Changelog

## 0.2.0 (2026-12-26)

Fixes from the 2026-12 audit (#5). A minor release because three of them can need a change in your code; see Upgrading.

- **Space on the focused stage no longer scrolls the page.**
- **A Space or middle-button drag that starts over content pans only.** The content no longer receives that `pointerdown`, so it is not dragged at the same time. `data-patchbay-ignore` content and a custom `panOnDrag` are unaffected.
- A held Space is released when the window loses focus, and `detach()` removes `data-patchbay-space` and `data-patchbay-panning`.
- A touch whose `pointerup` or `pointercancel` is stopped by content no longer stays active (it turned the next finger into a pinch).
- **Types:** `viewport.d.ts` and `wires.d.ts` now declare only what their subpaths export (they declared everything, so imports that fail at runtime type-checked).
- `createViewport()` and `set()` throw a `RangeError` for non-finite `x`, `y` or `zoom` (`createViewport` accepted `NaN`; `set({ zoom: Infinity })` clamped to `maxZoom`).
- `connectDrag()`: a `hitTest` that returns `null` or `false` no longer calls `onHover` with that value.
- Development only: happy-dom 21 (closes #4).
- **Upgrading:** `^0.1.0` doesn't reach `0.2.0`; change the range.
  - If content on the stage has its own middle-button or Space-drag handling, mark it `data-patchbay-ignore`, or pass your own `panOnDrag`: with the default policy that content no longer gets the `pointerdown`.
  - In TypeScript, import wire types (`Wires`, `WireShape`, ...) from `@johnhenry/patchbay/wires` or the main entry, and viewport types from `/viewport` or the main entry. Each subpath used to declare both.
  - `createViewport({ zoom: NaN })` and `set({ zoom: Infinity })` throw now; pass a finite number (`viewport.maxZoom` for the largest zoom).

## 0.1.0 (2026-10-16)

- **`attachViewport()`: two-finger pinch zoom and pan on touch screens** (closes #1, requested by Viaframe#561). Two active touch pointers zoom the viewport about their midpoint (`zoomAt(midpoint, distanceNow / distanceBefore)`) and pan it by the midpoint's travel. A second finger cancels the one-finger pan. Touches that start inside `[data-patchbay-ignore]` are skipped. Mouse, pen and one-finger behaviour are unchanged. The container gets `touch-action: none` while attached (restored on `detach()`).

## 0.0.0 (2026-10-09)

First release. A new package, never published under another name.

- **`createViewport()`: pure pan/zoom state and math.** Screen/world conversion, `zoomAt` that keeps the point under the cursor fixed (even when clamped), `fit`, `centerOn`, `visibleRect`, `boundsOf`.
- **`attachViewport()`: gestures.** Wheel pans and Ctrl/⌘+wheel or trackpad pinch zooms about the cursor; empty-canvas, middle-button and Space drags pan; keyboard zoom and pan while focused; `data-patchbay-ignore` hands wheel and drag back to content that needs them (scrolling output, an interactive ecmanim camera). Ctrl+wheel and trackpad pinch always zoom whatever the `wheel` policy (an earlier draft panned on pinch under `wheel: "zoom"`), at the same rate as ⌘+wheel (it was 4x faster); drags that start on a wire pan like empty canvas. Returns a `coordinates` hook (`toWorld`, `toStage`, `scale`) for drag code and window managers. Two bugs were found in a real browser and in happy-dom before release and fixed: a missing `ctrlKey` was read as "zoom" (now coerced to a boolean), and one mouse-wheel notch with Ctrl zoomed 3.3x (the per-event delta is now capped).
- **Wires.** `wirePath()` cubic paths with directional handles, `createWires()` keyed SVG paths with frame-coalesced redraws, `connectDrag()` drag-to-connect with connect / drop-on-empty / cancel outcomes, `anchorOf()`.
- Optional `patchbay.css` with a world-locked dot grid and non-scaling wire strokes; a wire with a `title` takes pointer events so its tooltip shows.
- Built for the miso spatial notebook.
