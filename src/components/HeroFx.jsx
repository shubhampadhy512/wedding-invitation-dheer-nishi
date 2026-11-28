// Decorative glow, twinkles, mist, water and floating lanterns for the hero.
// lantern: [left %, delay s, width px, duration s]
const LANTERNS = [
  [8, 0, 34, 16],
  [24, 4, 24, 20],
  [70, 2, 40, 17],
  [86, 7, 28, 22],
  [48, 9, 20, 24],
  [60, 12, 32, 19],
];
// twinkle: [left %, top %, delay s]
const TWINKLES = [
  [38, 15, 0],
  [44, 12, 0.8],
  [50, 10, 1.6],
  [56, 12, 0.4],
  [62, 15, 1.2],
  [42, 22, 2],
  [58, 22, 0.6],
  [50, 19, 1.4],
];

export default function HeroFx() {
  return (
    <div className="hfx" aria-hidden="true">
      <div className="glow" />
      {TWINKLES.map(([left, top, delay], i) => (
        <i key={"t" + i} className="twk" style={{ left: left + "%", top: top + "%", animationDelay: delay + "s" }} />
      ))}
      <div className="mist m1" />
      <div className="mist m2" />
      <div className="wtr" />
      {LANTERNS.map(([left, delay, size, dur], i) => (
        <i
          key={"l" + i}
          className="lan"
          style={{
            left: left + "%",
            width: size,
            height: size * 1.3,
            animationDuration: dur + "s," + dur / 3.2 + "s",
            animationDelay: delay + "s," + delay + "s",
          }}
        />
      ))}
    </div>
  );
}
