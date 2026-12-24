// Single source of truth for device performance tier across the portfolio.
// Returns 'high' | 'mid' | 'low'. Honours ?perf=low and ?perf=high overrides
// and respects prefers-reduced-motion, Save-Data, and runtime downgrades.

const VALID_TIERS = new Set(["high", "mid", "low"]);

function getQueryOverride() {
  if (typeof window === "undefined") return null;
  try {
    const param = new URLSearchParams(window.location.search).get("perf");
    if (param === "low" || param === "high") return param;
  } catch {
    // ignore malformed URLs
  }
  return null;
}

export function getPerfOverride() {
  return getQueryOverride();
}

export function computeDeviceTier() {
  if (typeof window === "undefined") return "high";

  const override = getQueryOverride();
  if (override) return override;

  if (window.__perfDowngrade) return "low";

  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return "low";
    }
  } catch {
    // ignore
  }

  const nav = window.navigator;
  if (nav.connection && nav.connection.saveData) return "low";

  const mem = typeof nav.deviceMemory === "number" ? nav.deviceMemory : undefined;
  const cores =
    typeof nav.hardwareConcurrency === "number" ? nav.hardwareConcurrency : undefined;

  if (mem !== undefined && mem <= 4) return "low";
  if (cores !== undefined && cores <= 4) return "low";

  try {
    if (window.matchMedia("(pointer: coarse)").matches) return "low";
  } catch {
    // ignore
  }

  if ((window.devicePixelRatio || 1) >= 2 && window.screen.width < 1600) {
    return "mid";
  }

  if (
    (cores === undefined || cores >= 8) &&
    (mem === undefined || mem >= 8)
  ) {
    return "high";
  }

  return "mid";
}

export function getDeviceTier() {
  if (typeof window === "undefined") return "high";

  const override = getQueryOverride();
  if (override) {
    if (document.documentElement.dataset.perf !== override) {
      document.documentElement.dataset.perf = override;
    }
    return override;
  }

  if (window.__perfDowngrade) {
    document.documentElement.dataset.perf = "low";
    return "low";
  }

  const existing = document.documentElement.dataset.perf;
  if (VALID_TIERS.has(existing)) return existing;

  const tier = computeDeviceTier();
  document.documentElement.dataset.perf = tier;
  return tier;
}
