
import { useEffect, useState } from "react";

import { EnvironmentContext } from "./environmentContext";

import {
  DEFAULT_ENVIRONMENT,
  ENVIRONMENT_STORAGE_KEY,
  getEnvironment,
} from "../data/environments";

// Read the visitor's previously selected environment
function getInitialEnvironment() {
  try {
    const savedEnvironment = localStorage.getItem(
      ENVIRONMENT_STORAGE_KEY
    );

    if (getEnvironment(savedEnvironment)) {
      return savedEnvironment;
    }
  } catch {
    // Storage may be unavailable in some browsers
  }

  return DEFAULT_ENVIRONMENT;
}

// Global environment provider
export function EnvironmentProvider({ children }) {
  const [environmentId, setEnvironmentId] = useState(
    getInitialEnvironment
  );

  // Get the complete environment object
  const environment = getEnvironment(environmentId);

  // Change the environment only if the ID is valid
  function changeEnvironment(id) {
    if (getEnvironment(id)) {
      setEnvironmentId(id);
    }
  }

  // Synchronise React state with the browser
  useEffect(() => {
    document.documentElement.dataset.environment =
      environmentId;

    try {
      localStorage.setItem(
        ENVIRONMENT_STORAGE_KEY,
        environmentId
      );
    } catch {
      // The theme still works without persistent storage
    }
  }, [environmentId]);

  // Values available to all descendant components
  const value = {
    environment,
    environmentId,
    changeEnvironment,
  };

  return (
    <EnvironmentContext.Provider value={value}>
      {children}
    </EnvironmentContext.Provider>
  );
}
