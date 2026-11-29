export default function Ecg({ className = "" }) {
  let d = "M0 30";
  for (let x = 0; x < 1600; x += 400) d += ` H${x + 130} l12 -6 l12 10 l12 -26 l16 48 l14 -34 l10 8 H${x + 400}`;
  return (
    <svg className={`ecg ${className}`} viewBox="0 0 1600 60" preserveAspectRatio="none" aria-hidden="true">
      <path className="base" d={d} fill="none" vectorEffect="non-scaling-stroke" />
      <path className="pulse" d={d} fill="none" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
