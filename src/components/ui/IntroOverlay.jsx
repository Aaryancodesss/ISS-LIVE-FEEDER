import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import useDashboardStore from "../../store/useDashboardStore";

function IntroOverlay() {
  const isVisible = useDashboardStore((state) => state.isIntroVisible);
  const dismissIntro = useDashboardStore((state) => state.dismissIntro);

  useEffect(() => {
    const timer = setTimeout(dismissIntro, 1800);
    return () => clearTimeout(timer);
  }, [dismissIntro]);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7 } }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#040711]"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="space-y-4 text-center"
          >
            <div className="mx-auto h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(114,246,255,1)_0%,rgba(114,246,255,0.24)_50%,transparent_70%)]" />
            <p className="font-display text-xs uppercase tracking-[0.5em] text-neon-cyan">
              OrbitalX boot sequence
            </p>
            <h1 className="font-display text-4xl font-bold">Space Intelligence Dashboard</h1>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default IntroOverlay;
