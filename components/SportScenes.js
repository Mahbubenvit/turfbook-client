// ক্রিকেট, বাস্কেটবল, টেনিস ও ব্যাডমিন্টনের animated illustration (SVG + SMIL, কোনো ছবি লাগে না)
const SKIN = "#f1b48a";
const DARK = "#121a2e";
const NAVY = "#1b2340";
const Shadow = ({ cx = 200 }) => <ellipse cx={cx} cy="408" rx="120" ry="12" fill="#000" opacity=".25" />;
const Svg = ({ className, label, children }) => (
  <svg viewBox="0 0 440 440" className={className} role="img" aria-label={label}>{children}</svg>
);
const T = ({ values, keyTimes, dur = "2.6s", type = "translate" }) => (
  <animateTransform attributeName="transform" type={type} values={values} keyTimes={keyTimes} dur={dur} repeatCount="indefinite" />
);
const Fade = ({ values, keyTimes, dur = "2.6s" }) => (
  <animate attributeName="opacity" values={values} keyTimes={keyTimes} dur={dur} repeatCount="indefinite" />
);

/* ---------------- Cricket ---------------- */
export function Cricket({ className }) {
  return (
    <Svg className={className} label="Batter hitting a cricket ball">
      <Shadow cx="220" />
      <g stroke="#f5deb3" strokeWidth="6" strokeLinecap="round"><path d="M96 396V300M112 396V300M128 396V300" /></g>
      <g>
        <T values="0 0;0 -3;0 0" keyTimes="0;0.5;1" dur="1.3s" />
        {/* পায়ের pad */}
        <path d="M222 252 L202 322 L190 396" stroke="#cbd5e1" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M222 252 L202 322 L190 396" stroke="#f8fafc" strokeWidth="25" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M244 252 L264 324 L272 396" stroke="#cbd5e1" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M244 252 L264 324 L272 396" stroke="#f8fafc" strokeWidth="25" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="186" cy="402" rx="20" ry="8" fill={DARK} /><ellipse cx="278" cy="402" rx="20" ry="8" fill={DARK} />
        {/* জার্সি */}
        <path d="M204 142 Q240 128 266 150 L252 266 L208 266 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
        <path d="M204 142 Q220 156 244 142" stroke="#f26b1d" strokeWidth="6" fill="none" strokeLinecap="round" />
        <rect x="208" y="252" width="44" height="14" fill="#f26b1d" />
        {/* মাথা ও helmet */}
        <rect x="232" y="124" width="14" height="18" rx="5" fill={SKIN} />
        <circle cx="242" cy="108" r="26" fill={SKIN} />
        <path d="M214 110 Q212 76 244 76 Q272 78 268 106 L238 100 Z" fill={NAVY} />
        <path d="M262 102 L276 108 M262 114 L274 118 M262 126 L270 126" stroke={NAVY} strokeWidth="3" strokeLinecap="round" />
        <circle cx="254" cy="110" r="2.4" fill="#2a1a12" />
        {/* হাত */}
        <path d="M232 162 L252 206" stroke={SKIN} strokeWidth="13" strokeLinecap="round" />
        <path d="M250 160 L260 204" stroke={SKIN} strokeWidth="13" strokeLinecap="round" />
        <circle cx="256" cy="206" r="10" fill="#f26b1d" />
      </g>
      {/* ব্যাট: হাতের কাছ থেকে ঘোরে */}
      <g>
        <T type="rotate" values="125 256 206;-30 256 206;-115 256 206;125 256 206" keyTimes="0;0.3;0.45;1" />
        <rect x="253" y="190" width="6" height="24" rx="3" fill={NAVY} />
        <path d="M249 212 H263 L266 296 Q256 304 246 296 Z" fill="#e0a869" stroke="#b9854a" strokeWidth="2" />
      </g>
      {/* বল */}
      <g>
        <T values="170 -50;0 0;120 -160;200 -310" keyTimes="0;0.3;0.6;0.9" />
        <Fade values="0;1;1;0;0" keyTimes="0;0.05;0.8;0.92;1" />
        <circle cx="305" cy="290" r="11" fill="#dc2626" />
        <path d="M296 286 Q305 290 314 286 M296 294 Q305 298 314 294" stroke="#fff" strokeWidth="1.6" fill="none" />
      </g>
    </Svg>
  );
}

/* ---------------- Basketball ---------------- */
export function Basketball({ className }) {
  return (
    <Svg className={className} label="Player shooting a basketball">
      <Shadow cx="190" />
      {/* hoop */}
      <rect x="362" y="150" width="8" height="260" rx="3" fill="#94a3b8" />
      <rect x="350" y="52" width="12" height="100" rx="3" fill="#e5e7eb" stroke="#94a3b8" strokeWidth="2" />
      <path d="M299 132 L312 180 L340 180 L353 132 M312 180 L322 132 M340 180 L330 132 M305 154 H347" stroke="#fff" strokeOpacity=".85" strokeWidth="2" fill="none" />
      <ellipse cx="326" cy="130" rx="28" ry="6" fill="none" stroke="#f26b1d" strokeWidth="5" />
      {/* খেলোয়াড় */}
      <g>
        <T values="0 0;0 -26;0 0;0 0" keyTimes="0;0.3;0.6;1" />
        <path d="M172 262 L150 324 L140 394" stroke={SKIN} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M194 262 L218 322 L226 394" stroke={SKIN} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M172 262 L156 306" stroke="#7c3aed" strokeWidth="34" strokeLinecap="round" />
        <path d="M194 262 L212 306" stroke="#7c3aed" strokeWidth="34" strokeLinecap="round" />
        <path d="M122 396 Q138 380 160 392 L164 404 L120 406 Z" fill="#f8fafc" stroke={DARK} strokeWidth="2" />
        <path d="M206 396 Q222 380 244 392 L248 404 L204 406 Z" fill="#f8fafc" stroke={DARK} strokeWidth="2" />
        <path d="M150 152 Q186 136 218 154 L208 270 L158 270 Z" fill="#7c3aed" />
        <text x="164" y="222" fontSize="40" fontWeight="800" fill="#fff" fontFamily="system-ui, sans-serif">23</text>
        <rect x="176" y="126" width="14" height="18" rx="5" fill={SKIN} />
        <circle cx="186" cy="108" r="27" fill={SKIN} />
        <path d="M160 102 Q162 76 188 76 Q212 78 214 100 Q196 88 160 102 Z" fill="#2a1a12" />
        <rect x="160" y="96" width="54" height="6" rx="3" fill="#f26b1d" />
        <circle cx="200" cy="110" r="2.4" fill="#2a1a12" />
        <path d="M212 162 L242 120 L262 78" stroke={SKIN} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M174 164 L208 118 L246 92" stroke={SKIN} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      {/* বল: হাত থেকে hoop-এ */}
      <g>
        <T values="-14 50;0 -26;32 -74;61 20;63 72;62 230" keyTimes="0;0.3;0.5;0.68;0.78;0.95" />
        <Fade values="0;1;1;0;0" keyTimes="0;0.08;0.85;0.97;1" />
        <circle cx="264" cy="100" r="20" fill="#f26b1d" stroke="#7c2d12" strokeWidth="2" />
        <path d="M244 100 H284 M264 80 V120 M250 86 Q264 100 250 114 M278 86 Q264 100 278 114" stroke="#7c2d12" strokeWidth="2" fill="none" />
      </g>
    </Svg>
  );
}

/* ---------------- Tennis ---------------- */
export function Tennis({ className }) {
  return (
    <Svg className={className} label="Player serving a tennis ball">
      <Shadow cx="215" />
      <path d="M30 404 H410" stroke="#fff" strokeOpacity=".5" strokeWidth="3" />
      <g>
        <T values="0 0;0 -4;0 0" keyTimes="0;0.5;1" dur="1.3s" />
        <path d="M192 268 L180 334 L174 394" stroke={SKIN} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M216 268 L236 330 L250 392" stroke={SKIN} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M192 268 L184 306" stroke={NAVY} strokeWidth="32" strokeLinecap="round" />
        <path d="M216 268 L230 304" stroke={NAVY} strokeWidth="32" strokeLinecap="round" />
        <path d="M156 396 Q172 382 194 392 L198 404 L154 406 Z" fill="#f8fafc" stroke={DARK} strokeWidth="2" />
        <path d="M232 394 Q248 380 270 390 L274 402 L230 404 Z" fill="#f8fafc" stroke={DARK} strokeWidth="2" />
        <path d="M178 160 Q205 146 236 164 L228 272 L186 272 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
        <path d="M190 156 L204 176 L220 156" stroke="#f26b1d" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="196" y="130" width="14" height="18" rx="5" fill={SKIN} />
        <circle cx="205" cy="114" r="26" fill={SKIN} />
        <path d="M180 108 Q182 84 206 84 Q228 86 230 106 L184 108 Z" fill="#fde047" />
        <path d="M222 106 L246 108 L222 114 Z" fill="#fde047" />
        <circle cx="217" cy="116" r="2.4" fill="#2a1a12" />
        {/* টস করা হাত */}
        <path d="M188 168 L172 128 L168 94" stroke={SKIN} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      {/* racket arm */}
      <g>
        <T type="rotate" values="-150 218 172;-150 218 172;0 218 172;110 218 172;-150 218 172" keyTimes="0;0.3;0.45;0.62;1" />
        <path d="M218 172 L218 116" stroke={SKIN} strokeWidth="13" strokeLinecap="round" />
        <path d="M218 112 L218 88" stroke={DARK} strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="218" cy="60" rx="21" ry="28" fill="#fff" fillOpacity=".12" stroke="#f26b1d" strokeWidth="5" />
        <path d="M218 33 V87 M200 60 H236 M204 46 H232 M204 74 H232" stroke="#fff" strokeOpacity=".55" strokeWidth="1.4" />
      </g>
      {/* বল */}
      <g>
        <T values="-48 36;0 0;150 100;270 270" keyTimes="0;0.45;0.7;0.92" />
        <Fade values="0;1;1;0;0" keyTimes="0;0.08;0.85;0.97;1" />
        <circle cx="218" cy="60" r="10" fill="#d9f99d" />
        <path d="M209 56 Q218 62 227 56" stroke="#fff" strokeWidth="1.8" fill="none" />
      </g>
    </Svg>
  );
}

/* ---------------- Badminton ---------------- */
export function Badminton({ className }) {
  return (
    <Svg className={className} label="Player smashing a shuttlecock">
      <Shadow cx="200" />
      {/* net */}
      <rect x="352" y="292" width="8" height="118" rx="3" fill="#94a3b8" />
      <path d="M262 300 H356 M262 322 H356 M262 344 H356 M262 366 H356 M280 300 V380 M304 300 V380 M328 300 V380" stroke="#fff" strokeOpacity=".55" strokeWidth="1.6" />
      <path d="M262 300 H356" stroke="#fff" strokeWidth="5" />
      <g>
        <T values="0 0;0 -24;0 0;0 0" keyTimes="0;0.45;0.7;1" />
        <path d="M182 266 L162 330 L158 394" stroke={SKIN} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M206 266 L232 326 L246 392" stroke={SKIN} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M182 266 L168 306" stroke="#f8fafc" strokeWidth="32" strokeLinecap="round" />
        <path d="M206 266 L224 304" stroke="#f8fafc" strokeWidth="32" strokeLinecap="round" />
        <path d="M140 396 Q156 382 178 392 L182 404 L138 406 Z" fill="#2563eb" stroke={DARK} strokeWidth="2" />
        <path d="M228 394 Q244 380 266 390 L270 402 L226 404 Z" fill="#2563eb" stroke={DARK} strokeWidth="2" />
        <path d="M166 162 Q196 148 228 166 L220 274 L174 274 Z" fill="#2563eb" />
        <path d="M180 158 L196 178 L214 158" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="188" y="132" width="14" height="18" rx="5" fill={SKIN} />
        <circle cx="197" cy="116" r="26" fill={SKIN} />
        <path d="M171 110 Q172 84 198 84 Q222 86 224 106 Q204 94 171 110 Z" fill="#2a1a12" />
        <circle cx="209" cy="118" r="2.4" fill="#2a1a12" />
        <path d="M176 170 L156 138 L140 112" stroke={SKIN} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      <g>
        <T values="0 0;0 -24;0 0;0 0" keyTimes="0;0.45;0.7;1" />
        <g>
          <T type="rotate" values="-140 214 174;-140 214 174;-8 214 174;105 214 174;-140 214 174" keyTimes="0;0.3;0.45;0.62;1" />
          <path d="M214 174 L214 124" stroke={SKIN} strokeWidth="13" strokeLinecap="round" />
          <path d="M214 120 L214 94" stroke={DARK} strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="214" cy="68" rx="17" ry="24" fill="#fff" fillOpacity=".1" stroke="#f43f5e" strokeWidth="5" />
          <path d="M214 46 V90 M199 68 H229 M203 56 H225 M203 80 H225" stroke="#fff" strokeOpacity=".55" strokeWidth="1.2" />
        </g>
      </g>
      {/* shuttlecock */}
      <g>
        <T values="-110 -70;0 0;120 170;190 290" keyTimes="0;0.45;0.62;0.8" />
        <Fade values="0;1;1;0;0" keyTimes="0;0.08;0.75;0.85;1" />
        <g transform="rotate(28 214 68)">
          <path d="M206 48 L214 70 L222 48 Z" fill="#fff" stroke="#cbd5e1" strokeWidth="1.5" />
          <path d="M210 48 L214 70 M218 48 L214 70" stroke="#cbd5e1" strokeWidth="1" />
          <circle cx="214" cy="73" r="5" fill="#f26b1d" />
        </g>
      </g>
    </Svg>
  );
}
