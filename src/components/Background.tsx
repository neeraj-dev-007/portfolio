import backgroundImage from "../assets/coolbackgrounds-fractalize-ranger_made.png";

/**
 * Fixed, layered backdrop that gives the glass something to refract:
 * the original fractal texture (kept from v1), slow-drifting aurora blobs,
 * a faint engineering grid and a film-grain overlay.
 */
const Background = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950">
    {/* Fractal texture */}
    <div
      className="absolute inset-0 opacity-[0.22] mix-blend-luminosity"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    />

    {/* Aurora blobs */}
    <div className="absolute -left-[10%] -top-[15%] h-[55vmax] w-[55vmax] animate-aurora rounded-full bg-teal-500/25 blur-[120px]" />
    <div className="absolute -right-[15%] top-[20%] h-[45vmax] w-[45vmax] animate-aurora-slow rounded-full bg-sky-600/20 blur-[120px]" />
    <div className="absolute -bottom-[20%] left-[20%] h-[50vmax] w-[50vmax] animate-aurora rounded-full bg-emerald-600/15 blur-[140px] [animation-delay:-8s]" />

    {/* Grid */}
    <div
      className="absolute inset-0 opacity-[0.35]"
      style={{
        backgroundImage:
          "linear-gradient(rgb(255 255 255 / 0.035) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.035) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
        maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%)",
      }}
    />

    {/* Vignette */}
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgb(4_7_10/0.55)_70%,rgb(4_7_10/0.9)_100%)]" />

    {/* Grain */}
    <svg className="absolute inset-0 h-full w-full opacity-[0.06] mix-blend-overlay">
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  </div>
);

export default Background;
