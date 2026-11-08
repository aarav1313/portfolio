/**
 * Page-wide atmosphere: a soft grid, two drifting colour blobs and a vignette.
 * Purely decorative and non-interactive.
 */
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-grid mask-fade-b" />

      <div
        className="blob animate-float-slow"
        style={{
          top: "-14rem",
          left: "-10rem",
          width: "38rem",
          height: "38rem",
          background:
            "radial-gradient(circle at 30% 30%, var(--flame), transparent 65%)",
        }}
      />
      <div
        className="blob animate-float-slower"
        style={{
          top: "4rem",
          right: "-14rem",
          width: "34rem",
          height: "34rem",
          background:
            "radial-gradient(circle at 60% 40%, var(--violet), transparent 65%)",
        }}
      />
      <div
        className="blob animate-float-slow"
        style={{
          top: "120vh",
          left: "40%",
          width: "30rem",
          height: "30rem",
          background:
            "radial-gradient(circle at 50% 50%, var(--mint), transparent 68%)",
          opacity: 0.28,
        }}
      />
    </div>
  );
}
