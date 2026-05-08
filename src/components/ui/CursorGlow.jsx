import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

function CursorGlow() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const x = useSpring(mouseX, { damping: 32, stiffness: 220, mass: 0.35 });
  const y = useSpring(mouseY, { damping: 32, stiffness: 220, mass: 0.35 });

  useEffect(() => {
    const update = (event) => {
      mouseX.set(event.clientX - 160);
      mouseY.set(event.clientY - 160);
    };

    window.addEventListener("pointermove", update);
    return () => window.removeEventListener("pointermove", update);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-10 hidden h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(114,246,255,0.22),transparent_60%)] blur-3xl md:block"
    />
  );
}

export default CursorGlow;
