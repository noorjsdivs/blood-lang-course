import { useCallback, useEffect, useRef, useState } from "react";
import { useLiveNews } from "./live";

/**
 * Loads something, and loads it again each time there is news.
 * `load` must be the same function every time, so write it outside the component.
 */
export function useLive<T>(load: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const requests = useRef(0);

  const reload = useCallback(async () => {
    const request = ++requests.current;
    try {
      const fresh = await load();
      // If a newer request has started since, this answer is out of date.
      if (request !== requests.current) return;
      setData(fresh);
      setProblem(null);
    } catch (error) {
      if (request === requests.current) setProblem(error instanceof Error ? error.message : "Something went wrong.");
    }
  }, [load]);

  useEffect(() => void reload(), [reload]);
  useLiveNews(reload, reload, reload);
  return { data, problem, reload };
}
