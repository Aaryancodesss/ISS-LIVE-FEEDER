import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

function TiltCard({ children, className = "" }) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 200, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 200, damping: 20 });
  const glowX = useTransform(springY, [-8, 8], ["40%", "60%"]);
  const glowY = useTransform(springX, [-8, 8], ["40%", "60%"]);

  const onMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width;
    const py = (event.clientY - bounds.top) / bounds.height;
    rotateY.set((px - 0.5) * 12);
    rotateX.set((0.5 - py) * 12);
  };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
      style={{
        rotateX: springX,
        rotateY: springY,
        transformStyle: "preserve-3d",
      }}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        style={{ left: glowX, top: glowY }}
        className="pointer-events-none absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-cyan/10 blur-3xl"
      />
      {children}
    </motion.div>
  );
}

export default TiltCard;
