const DROPS = [
  [6, 14, 16, 0], [14, 9, 22, 4], [23, 18, 19, 8], [33, 11, 26, 2], [44, 15, 18, 10], [53, 8, 24, 6],
  [62, 17, 20, 1], [71, 12, 17, 9], [80, 20, 23, 5], [88, 10, 21, 12], [94, 15, 25, 3], [38, 22, 15, 7],
];
export default function FloatDrops() {
  return (
    <div className="float-drops" aria-hidden="true">
      {DROPS.map(([l, s, d, dl], i) => (
        <span key={i} style={{ left: `${l}%`, "--s": `${s}px`, "--d": `${d}s`, "--dl": `-${dl}s` }} />
      ))}
    </div>
  );
}
