// ========================================
// Liquid Glass — Optical Distortion
// ========================================

export default function GlassFilter() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{
        position: "absolute",
        pointerEvents: "none",
      }}
    >
      <defs>
        <filter
          id="liquid-glass-refraction"
          x="-20%"
          y="-50%"
          width="140%"
          height="200%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.025"
            numOctaves="1"
            seed="8"
            result="distortion"
          />

          <feGaussianBlur
            in="distortion"
            stdDeviation="2"
            result="smoothDistortion"
          />

          <feDisplacementMap
            in="SourceGraphic"
            in2="smoothDistortion"
            scale="12"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}