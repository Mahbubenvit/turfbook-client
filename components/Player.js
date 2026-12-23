// বল কিক করা খেলোয়াড়ের animated illustration (SVG, কোনো ছবি লাগে না)
export default function Player({ className = "" }) {
  const skin = "#f1b48a";
  return (
    <svg viewBox="0 0 440 440" className={className} role="img" aria-label="Footballer kicking a ball">
      {/* মাটির ছায়া */}
      <ellipse cx="200" cy="408" rx="120" ry="12" fill="#000" opacity=".25" />

      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="1.2s" repeatCount="indefinite" />

        {/* দাঁড়ানো পা */}
        <path d="M185 232 L172 305 L160 385" stroke={skin} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M172 305 L160 385" stroke="#f26b1d" strokeWidth="26" strokeLinecap="round" fill="none" strokeDasharray="0 0" opacity="0" />
        <path d="M168 330 L160 385" stroke="#fff" strokeWidth="26" strokeLinecap="round" fill="none" />
        <path d="M166 345 L162 365" stroke="#f26b1d" strokeWidth="27" strokeLinecap="butt" fill="none" />
        <path d="M185 232 L174 295" stroke="#1b2340" strokeWidth="34" strokeLinecap="round" fill="none" />
        <path d="M144 388 Q158 372 186 384 L190 398 L140 400 Z" fill="#121a2e" />

        {/* ধড় (জার্সি) */}
        <path d="M196 112 Q238 100 262 126 L236 240 Q205 250 172 232 Z" fill="#f26b1d" />
        <path d="M196 112 Q215 124 240 114" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
        <text x="204" y="190" fontSize="44" fontWeight="800" fill="#fff" fontFamily="system-ui, sans-serif" transform="rotate(-8 204 190)">10</text>

        {/* হাত: পেছনে ও সামনে */}
        <path d="M205 130 L150 108 L128 78" stroke={skin} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M205 130 L180 120" stroke="#f26b1d" strokeWidth="20" strokeLinecap="round" fill="none" />
        <path d="M252 134 L304 156 L330 188" stroke={skin} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M252 134 L278 146" stroke="#f26b1d" strokeWidth="20" strokeLinecap="round" fill="none" />

        {/* মাথা */}
        <rect x="218" y="92" width="16" height="22" rx="6" fill={skin} />
        <circle cx="238" cy="72" r="30" fill={skin} />
        <path d="M208 68 Q214 36 248 38 Q272 42 268 66 Q250 52 226 62 Z" fill="#2a1a12" />
        <circle cx="254" cy="74" r="2.6" fill="#2a1a12" />
        <path d="M250 90 Q258 94 264 88" stroke="#b5644a" strokeWidth="2.5" fill="none" strokeLinecap="round" />

        {/* কিক করা পা: hip থেকে ঘোরে */}
        <g>
          <animateTransform attributeName="transform" type="rotate"
            values="38 205 232;0 205 232;-16 205 232;38 205 232" keyTimes="0;0.25;0.4;1" dur="2.6s" repeatCount="indefinite" />
          <path d="M205 232 L282 258 L336 214" stroke={skin} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M296 250 L336 214" stroke="#fff" strokeWidth="26" strokeLinecap="round" fill="none" />
          <path d="M312 238 L322 228" stroke="#f26b1d" strokeWidth="27" strokeLinecap="butt" fill="none" />
          <path d="M205 232 L268 252" stroke="#1b2340" strokeWidth="34" strokeLinecap="round" fill="none" />
          <path d="M326 206 L352 206 L360 226 L328 232 Z" fill="#121a2e" transform="rotate(-30 340 218)" />
        </g>
      </g>

      {/* বল */}
      <g>
        <animateTransform attributeName="transform" type="translate"
          values="0 0;0 0;70 -90;140 -30;175 60;175 60" keyTimes="0;0.25;0.5;0.75;0.92;1" dur="2.6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.12;0.85;0.96;1" dur="2.6s" repeatCount="indefinite" />
        <g>
          <animateTransform attributeName="transform" type="rotate" values="0 366 202;720 366 202" dur="2.6s" repeatCount="indefinite" />
          <circle cx="366" cy="202" r="22" fill="#fff" stroke="#121a2e" strokeWidth="2.5" />
          <polygon points="366,190 377,198 373,211 359,211 355,198" fill="#121a2e" />
          <path d="M366 190 L366 180 M377 198 L387 194 M373 211 L380 220 M359 211 L352 220 M355 198 L345 194" stroke="#121a2e" strokeWidth="2.5" />
        </g>
      </g>
    </svg>
  );
}
