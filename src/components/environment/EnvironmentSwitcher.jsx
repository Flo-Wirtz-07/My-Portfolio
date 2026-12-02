import {
  Orbit,
  Sparkles,
  Landmark,
} from "lucide-react";

import {
  liquidSpring,
  liquidPress,
} from "../../utils/animations";

import {
  motion,
  LayoutGroup,
  useReducedMotion,
} from "motion/react";

import { useEnvironment } from "../../hooks/useEnvironment";

import LiquidGlass from
  "../common/liquid-glass/LiquidGlass";

import "./EnvironmentSwitcher.css";

// ========================================
// Environment Options
// ========================================

const environmentOptions = [
  {
    id: "elysium",
    name: "Elysium",
    icon: Orbit,
  },
  {
    id: "genesis",
    name: "Genesis",
    icon: Sparkles,
  },
  {
    id: "aeternum",
    name: "Aeternum",
    icon: Landmark,
  },
];

// ========================================
// Environment Switcher
// ========================================

export default function EnvironmentSwitcher() {
  const { environmentId, changeEnvironment } =
    useEnvironment();

  const reduceMotion = useReducedMotion();

  const spring = reduceMotion
    ? { duration: 0 }
    : liquidSpring;

  return (
    <LiquidGlass className="environment-switcher">
      <LayoutGroup id="environment-navigation">
        <div
          className="environment-options"
          role="group"
          aria-label="Choose environment"
        >
          {environmentOptions.map((option) => {
            const Icon = option.icon;

            const isActive =
              environmentId === option.id;

            return (
              <motion.button
                key={option.id}
                type="button"
                className={`environment-option ${
                  isActive ? "is-active" : ""
                }`}
                onClick={() =>
                  changeEnvironment(option.id)
                }
                aria-label={option.name}
                aria-pressed={isActive}

              >
                {isActive && (
                  <motion.span
                    layoutId="environment-liquid"
                    className="liquid-selection"
                    transition={spring}
                    initial={false}
                    aria-hidden="true"
                  />
                )}

                <Icon
                  size={21}
                  strokeWidth={1.7}
                  className="environment-icon"
                />

                <span className="environment-tooltip">
                  {option.name}
                </span>
              </motion.button>
            );
          })}
        </div>
      </LayoutGroup>
    </LiquidGlass>
  );
}