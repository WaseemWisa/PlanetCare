import { useEffect, useMemo, useState } from "react";

/**
 * Replays CSV rows as a live feed: reveals one more row every `intervalMs`,
 * then starts over once all rows have been shown.
 */
export default function useReplay(rows, { intervalMs = 2000, minRows = 2 } = {}) {
  const [count, setCount] = useState(Math.min(minRows, rows.length));

  useEffect(() => {
    const id = setInterval(
      () => setCount((c) => (c >= rows.length ? Math.min(minRows, rows.length) : c + 1)),
      intervalMs
    );
    return () => clearInterval(id);
  }, [rows.length, intervalMs, minRows]);

  return useMemo(() => rows.slice(0, count), [rows, count]);
}
