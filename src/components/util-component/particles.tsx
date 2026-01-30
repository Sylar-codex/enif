const particles = Array.from({ length: 30 });

export const Particles = () => (
  <>
    {particles.map((_, i) => {
      const size = Math.random() * 5 + 2;

      return (
        <span
          key={i}
          className="absolute rounded-full bg-black/60"
          style={{
            width: size,
            height: size,
            top: `${Math.random() * 90}%`,
            left: `${Math.random() * 90}%`,
          }}
        />
      );
    })}
  </>
);
