
import { useContext } from "react";

import { EnvironmentContext } from "../context/environmentContext";

export function useEnvironment() {
  const context = useContext(EnvironmentContext);

  if (context === null) {
    throw new Error(
      "useEnvironment must be used inside EnvironmentProvider"
    );
  }

  return context;
}
