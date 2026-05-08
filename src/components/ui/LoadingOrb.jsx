import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

function LoadingOrb({ className, label = "Loading" }) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-4", className)}>
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        className="h-16 w-16 rounded-full bg-[radial-gradient(circle,rgba(114,246,255,1)_0%,rgba(114,246,255,0.2)_60%,transparent_70%)]"
      />
      <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{label}</p>
    </div>
  );
}

export default LoadingOrb;
