import { useEffect, useState } from "react";
import { type Rules, startRules } from "./rules";

let loading: Promise<Rules> | undefined;

/** The rules, or null while they load. Without them the form still works: the API always decides. */
export function useRules(): Rules | null {
  const [rules, setRules] = useState<Rules | null>(null);
  useEffect(() => {
    loading ??= fetch("/rules.wasm").then((response) => response.arrayBuffer()).then(startRules);
    loading.then(setRules, () => (loading = undefined));
  }, []);
  return rules;
}
