import { useState, useEffect } from "react";
import { loadState } from "@/services/state";
import { AppState } from "../../../shared/interfaces";

export function useBackend(): AppState {
  const [state, setState] = useState<AppState>(loadState());

  useEffect(() => {
    const handleStateChange = () => {
      setState(loadState());
    };

    window.addEventListener("ca_quant_state_changed", handleStateChange);
    return () => {
      window.removeEventListener("ca_quant_state_changed", handleStateChange);
    };
  }, []);

  return state;
}
