// The Architecture page's principles: scroll timing. Their content is in
// lib/architecture.ts.

// Scroll: each photograph opens as a window, from `inset` of its box on every
// side to the whole of it, while its top rises from the bottom of the screen
// to `openAt` down it. The title and the facts rise out from under their rows
// once the block's top is `rowsAt` down the screen (in time, WHY_ROWS).
export const PRINCIPLE_MOTION = { inset: 12, openAt: 0.25, rowsAt: 0.75 };
