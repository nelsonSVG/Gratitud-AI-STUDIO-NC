export default function SacredGeometryBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Top-right subtle Seed of Life geometry */}
      <svg
        viewBox="0 0 600 600"
        fill="none"
        className="absolute -top-24 -right-24 h-[520px] w-[520px] opacity-[0.09] md:h-[680px] md:w-[680px]"
      >
        <circle cx="300" cy="300" r="240" stroke="#444444" strokeWidth="1.1" />
        <circle cx="300" cy="300" r="160" stroke="#FF6100" strokeWidth="1.1" />
        <circle cx="300" cy="300" r="80" stroke="#444444" strokeWidth="1" />
        <circle cx="300" cy="220" r="80" stroke="#444444" strokeWidth="1" />
        <circle cx="300" cy="380" r="80" stroke="#444444" strokeWidth="1" />
        <circle cx="369.28" cy="260" r="80" stroke="#444444" strokeWidth="1" />
        <circle cx="230.72" cy="260" r="80" stroke="#444444" strokeWidth="1" />
        <circle cx="369.28" cy="340" r="80" stroke="#444444" strokeWidth="1" />
        <circle cx="230.72" cy="340" r="80" stroke="#444444" strokeWidth="1" />
        <line x1="300" y1="30" x2="300" y2="570" stroke="#444444" strokeWidth="0.8" />
        <line x1="30" y1="300" x2="570" y2="300" stroke="#444444" strokeWidth="0.8" />
        <polygon
          points="300,140 438.56,380 161.44,380"
          stroke="#FF6100"
          strokeWidth="0.9"
        />
        <polygon
          points="300,460 438.56,220 161.44,220"
          stroke="#444444"
          strokeWidth="0.9"
        />
      </svg>

      {/* Bottom-left subtle concentric vesica geometry */}
      <svg
        viewBox="0 0 500 500"
        fill="none"
        className="absolute -bottom-28 -left-28 h-[420px] w-[420px] opacity-[0.08] md:h-[560px] md:w-[560px]"
      >
        <circle cx="250" cy="250" r="210" stroke="#444444" strokeWidth="1.1" />
        <circle cx="250" cy="250" r="145" stroke="#FF6100" strokeWidth="1.1" />
        <circle cx="205" cy="250" r="110" stroke="#444444" strokeWidth="1" />
        <circle cx="295" cy="250" r="110" stroke="#444444" strokeWidth="1" />
        <circle cx="250" cy="205" r="110" stroke="#444444" strokeWidth="1" />
        <circle cx="250" cy="295" r="110" stroke="#444444" strokeWidth="1" />
      </svg>
    </div>
  );
}
