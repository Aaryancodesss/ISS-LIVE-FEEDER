import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "../../utils/cn";

function MagneticButton({ children, className, ...props }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 14 });
  const springY = useSpring(y, { stiffness: 180, damping: 14 });

  const handleMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - bounds.left - bounds.width / 2;
    const offsetY = event.clientY - bounds.top - bounds.height / 2;
    x.set(offsetX * 0.15);
    y.set(offsetY * 0.15);
  };

  return (
    <motion.button
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={cn(
        "rounded-full border border-white/10 bg-white/10 px-5 py-3 font-medium text-white shadow-glow backdrop-blur-xl transition hover:border-neon-cyan/30",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default MagneticButton;
