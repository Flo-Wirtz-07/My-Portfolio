import { motion, useReducedMotion } from "motion/react";

import "./LiquidGlass.css";

// ========================================
// Reusable Liquid Glass Container
// ========================================

export default function LiquidGlass({
  children,
  className = "",
  interactive = false,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  const handlePointerMove = (event) => {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();

    const x =
      ((event.clientX - rect.left) / rect.width) * 100;

    const y =
      ((event.clientY - rect.top) / rect.height) * 100;

    element.style.setProperty("--glass-x", `${x}%`);
    element.style.setProperty("--glass-y", `${y}%`);
  };

  const handlePointerLeave = (event) => {
    event.currentTarget.style.setProperty(
      "--glass-x",
      "50%"
    );

    event.currentTarget.style.setProperty(
      "--glass-y",
      "0%"
    );
  };

  return (
    <motion.div
      className={`liquid-glass ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={
        interactive && !reduceMotion
          ? { scale: 1.035 }
          : undefined
      }
      whileTap={
        interactive && !reduceMotion
          ? { scale: 0.96 }
          : undefined
      }
      transition={{
        type: "spring",
        stiffness: 420,
        damping: 28,
        mass: 0.7,
      }}
      {...props}
    >
      {/* Optical surface */}

      <div
        className="liquid-glass__refraction"
        aria-hidden="true"
      />

      {/* Reflective edges */}

      <div
        className="liquid-glass__reflection"
        aria-hidden="true"
      />

      {/* Interactive light reflection */}

      <div
        className="liquid-glass__shine"
        aria-hidden="true"
      />

      {/* Actual content */}

      <div className="liquid-glass__content">
        {children}
      </div>
    </motion.div>
  );
}