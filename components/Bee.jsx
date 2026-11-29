export default function Bee({ className = "", size, light = false }) {
  const body = light ? "#FFF9EE" : "#F3A521";
  return (
    <svg className={className} viewBox="0 0 200 200" width={size} height={size} aria-hidden="true">
      <ellipse cx="100" cy="120" rx="46" ry="36" fill={body} />
      <path d="M60 108 a46 20 0 0 1 80 0" fill="#241C10" />
      <path d="M58 132 a46 14 0 0 0 84 0" fill="#241C10" />
      {!light && <ellipse cx="100" cy="120" rx="46" ry="36" fill="none" stroke="#241C10" strokeWidth="2" />}
      <ellipse cx="70" cy="95" rx="20" ry="14" fill="#FFF" opacity="0.85" transform="rotate(-20 70 95)" />
      <ellipse cx="130" cy="95" rx="20" ry="14" fill="#FFF" opacity="0.85" transform="rotate(20 130 95)" />
      <circle cx="100" cy="82" r="26" fill={body} />
      <path d="M76 72 a26 20 0 0 1 48 0 Z" fill="#FFFFFF" />
      <rect x="93" y="58" width="14" height="14" fill="#D42A3D" />
      <rect x="88" y="63" width="24" height="4" fill="#D42A3D" />
      <circle cx="90" cy="86" r="3.5" fill="#241C10" />
      <circle cx="110" cy="86" r="3.5" fill="#241C10" />
      <path d="M92 96 q8 6 16 0" stroke="#241C10" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M65 145 q-14 6 -16 22" stroke="#241C10" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M13 158 q22 -18 30 4 q-16 10 -30 -4 Z" fill="#D42A3D" />
      <circle cx="16" cy="160" r="3" fill="#fff" />
    </svg>
  );
}
