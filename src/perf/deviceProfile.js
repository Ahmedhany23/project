const getDetectedTier = () => {
  if (typeof window === "undefined") return "mid";

  const nav = window.navigator;
  const memory = nav.deviceMemory;
  const cores = nav.hardwareConcurrency;
  const saveData = nav.connection?.saveData;

  if (saveData || (memory && memory <= 4) || (cores && cores <= 4)) return "low";
  if (memory >= 8 && cores >= 8 && window.innerWidth >= 1440) return "high";
  return "mid";
};

export function getDeviceTier() {
  if (typeof window === "undefined") return "mid";
  if (window.__perfDowngrade) return "low";
  const override = new URLSearchParams(window.location.search).get("perf");
  if (override === "low" || override === "high") return override;

  const tier = document.documentElement.dataset.perf;
  return tier === "low" || tier === "high" || tier === "mid"
    ? tier
    : getDetectedTier();
}
