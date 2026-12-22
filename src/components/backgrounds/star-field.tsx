
const stars = Array.from({ length: 160 }, (_, index) => {
  const seed = index + 1;

  const random = (value: number) => {
    const x = Math.sin(seed * value) * 10000;
    return x - Math.floor(x);
  };

  const type = random(12.9898);

  return {
    id: index,
    left: `${random(78.233) * 100}%`,
    top: `${random(39.425) * 100}%`,
    type:
      type > 0.97
        ? "sparkle"
        : type > 0.88
          ? "bright"
          : type > 0.65
            ? "medium"
            : "tiny",
    delay: `${-(random(43.12) * 8)}s`,
    duration: `${3 + random(17.31) * 4}s`,
  };
});

export default function StarField() {
  return (
    <div className="star-field" aria-hidden="true">
      {stars.map((star) => (
        <span
          key={star.id}
          className={`star-particle star-${star.type}`}
          style={{
            left: star.left,
            top: star.top,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </div>
  );
}
