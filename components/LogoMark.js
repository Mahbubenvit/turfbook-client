// TurfBook logo: "T"-এর মাথা মাঠের লাইন, ball-এর গতিপথসহ।
// hover/tap করলে badge হেলে যায়, ball লাফায়, আর dotted পথ আঁকা হয়।
export default function LogoMark({ className = "h-9 w-9" }) {
  return (
    <svg viewBox="0 0 48 48" className={`logo-mark ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="lm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff8a3d" />
          <stop offset="1" stopColor="#f43f5e" />
        </linearGradient>
      </defs>
      <g className="logo-badge">
        <rect width="48" height="48" rx="14" fill="url(#lm-bg)" />
        <rect className="logo-bar" x="10" y="12" width="28" height="7" rx="3.5" fill="#fff" />
        <rect x="20.5" y="12" width="7" height="25" rx="3.5" fill="#fff" />
        <path className="logo-path" d="M31 41 Q38 38 39 30" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="2" strokeDasharray="2 3" strokeLinecap="round" />
        <circle className="logo-ball" cx="39" cy="28" r="4.5" fill="#121a2e" stroke="#fff" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
