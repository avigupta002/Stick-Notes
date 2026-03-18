export const NOTE_COLORS = [
  { id: "yellow", bg: "#FEF08A", text: "#713f12", border: "#FDE047" },
  { id: "rose", bg: "#FDA4AF", text: "#881337", border: "#FB7185" },
  { id: "sky", bg: "#BAE6FD", text: "#0c4a6e", border: "#7DD3FC" },
  { id: "mint", bg: "#A7F3D0", text: "#064e3b", border: "#6EE7B7" },
];

export const INITIAL_NOTES = [
  {
    id: 1,
    body: "Drag me!",
    color: NOTE_COLORS[0],
    position: { x: 100, y: 100 },
    image: null,
    zIndex: 1,
  },
];