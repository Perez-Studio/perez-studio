// Runs `work` once the page has loaded and the browser has a spare moment,
// unless `signal` aborts first.
export function whenQuiet(work: () => void, signal: AbortSignal) {
  const wait = () => {
    if (signal.aborted) return;
    // Safari has no requestIdleCallback.
    if ("requestIdleCallback" in window) {
      const idle = requestIdleCallback(work, { timeout: 3000 });
      signal.addEventListener("abort", () => cancelIdleCallback(idle), { once: true });
    } else {
      const timer = setTimeout(work, 200);
      signal.addEventListener("abort", () => clearTimeout(timer), { once: true });
    }
  };
  if (document.readyState === "complete") wait();
  else addEventListener("load", wait, { once: true, signal });
}
