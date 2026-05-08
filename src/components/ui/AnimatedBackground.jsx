import { motion, useScroll, useTransform } from "framer-motion";
import { orbitPoints } from "../../constants/nav";

function AnimatedBackground() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-mesh opacity-90"
      />
      <div className="absolute inset-0">
        {[...Array(70)].map((_, index) => (
          <span
            key={index}
            className="absolute rounded-full bg-white/80"
            style={{
              left: `${(index * 17) % 100}%`,
              top: `${(index * 29) % 100}%`,
              width: `${index % 3 === 0 ? 3 : 2}px`,
              height: `${index % 3 === 0 ? 3 : 2}px`,
              opacity: 0.25 + ((index * 7) % 10) / 20,
              animation: `float ${6 + (index % 5)}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(114,246,255,0.12),transparent_0,transparent_25%),radial-gradient(circle_at_80%_18%,rgba(169,114,255,0.14),transparent_0,transparent_20%),radial-gradient(circle_at_50%_90%,rgba(91,140,255,0.16),transparent_0,transparent_25%)]" />
      {orbitPoints.map((point) => (
        <motion.div
          key={`${point.x}-${point.y}`}
          className={`absolute ${point.size} rounded-full bg-neon-cyan/70 shadow-[0_0_20px_rgba(114,246,255,0.7)]`}
          style={{ left: point.x, top: point.y }}
          animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div className="absolute inset-x-0 top-[22%] h-px bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-[28%] h-px bg-gradient-to-r from-transparent via-neon-violet/20 to-transparent" />
    </div>
  );
}

export default AnimatedBackground;
