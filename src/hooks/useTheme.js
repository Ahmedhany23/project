import { useEffect, useRef, useState } from "react";

// Dark is the default. The choice is saved in localStorage ("currentMode").
function applyTheme(nextTheme) {
  document.body.classList.toggle("light", nextTheme === "light");
  document.body.classList.toggle("dark", nextTheme === "dark");
  localStorage.setItem("currentMode", nextTheme);
}

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("currentMode") || "dark";
  });
  const activeTransitionRef = useRef(null);
  const overlayRef = useRef(null);
  const themeBackgroundsRef = useRef(null);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const overlay = document.createElement("div");
    overlay.setAttribute("aria-hidden", "true");
    Object.assign(overlay.style, {
      position: "fixed",
      left: "0px",
      top: "0px",
      width: "0px",
      height: "0px",
      borderRadius: "50%",
      pointerEvents: "none",
      zIndex: "9999",
      transformOrigin: "center center",
      transform: "scale(0)",
      opacity: "0",
      visibility: "hidden",
      contain: "strict",
    });
    document.documentElement.appendChild(overlay);

    overlay.className = "dark";
    const darkBackground =
      getComputedStyle(overlay).getPropertyValue("--bg").trim() || "#0c0c0d";
    overlay.className = "light";
    const lightBackground =
      getComputedStyle(overlay).getPropertyValue("--bg").trim() || "#f1ede6";
    overlay.className = "";

    overlayRef.current = overlay;
    themeBackgroundsRef.current = {
      dark: darkBackground,
      light: lightBackground,
    };

    return () => {
      activeTransitionRef.current?.cancel();
      activeTransitionRef.current = null;
      document.documentElement.classList.remove("theme-transition");
      overlay.remove();
      overlayRef.current = null;
      themeBackgroundsRef.current = null;
    };
  }, []);

  const toggleTheme = (event) => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const noHover = window.matchMedia("(hover: none)").matches;
    const isKeyboard = !event || event.detail === 0;

    if (activeTransitionRef.current) {
      activeTransitionRef.current.cancel();
      activeTransitionRef.current = null;
    }

    if (reduced || noHover || isKeyboard) {
      applyTheme(nextTheme);
      setTheme(nextTheme);
      return;
    }

    const overlay = overlayRef.current;
    const themeBackgrounds = themeBackgroundsRef.current;
    if (!overlay || !themeBackgrounds) {
      applyTheme(nextTheme);
      setTheme(nextTheme);
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = event.currentTarget?.getBoundingClientRect?.();
    const cx = rect ? rect.left + rect.width / 2 : vw / 2;
    const cy = rect ? rect.top + rect.height / 2 : vh / 2;
    const radius = Math.max(
      Math.hypot(cx, cy),
      Math.hypot(vw - cx, cy),
      Math.hypot(cx, vh - cy),
      Math.hypot(vw - cx, vh - cy),
    );
    const size = Math.ceil(radius * 2);

    overlay.style.left = `${cx - size / 2}px`;
    overlay.style.top = `${cy - size / 2}px`;
    overlay.style.width = `${size}px`;
    overlay.style.height = `${size}px`;
    overlay.style.backgroundColor = themeBackgrounds[nextTheme];
    overlay.style.transform = "scale(0)";
    overlay.style.opacity = "1";
    overlay.style.visibility = "visible";
    overlay.style.willChange = "transform";
    document.documentElement.classList.add("theme-transition");

    let cancelled = false;
    let expandAnim = null;
    let fadeAnim = null;

    const cleanup = () => {
      cancelled = true;
      expandAnim?.cancel();
      fadeAnim?.cancel();
      document.documentElement.classList.remove("theme-transition");
      overlay.style.visibility = "hidden";
      overlay.style.opacity = "0";
      overlay.style.transform = "scale(0)";
      overlay.style.width = "0px";
      overlay.style.height = "0px";
      overlay.style.willChange = "";
    };

    activeTransitionRef.current = { cancel: cleanup };

    expandAnim = overlay.animate(
      [{ transform: "scale(0)" }, { transform: "scale(1)" }],
      { duration: 420, easing: "ease-out", fill: "forwards" },
    );

    expandAnim.finished
      .then(() => {
        if (cancelled) return null;
        overlay.style.transform = "scale(1)";
        applyTheme(nextTheme);
        setTheme(nextTheme);

        fadeAnim = overlay.animate(
          [{ opacity: 1 }, { opacity: 0 }],
          { duration: 180, easing: "ease-out", fill: "forwards" },
        );
        return fadeAnim.finished;
      })
      .then(() => {
        if (cancelled) return;
        cleanup();
        if (activeTransitionRef.current?.cancel === cleanup) {
          activeTransitionRef.current = null;
        }
      })
      .catch(() => {
        if (!cancelled) {
          applyTheme(nextTheme);
          setTheme(nextTheme);
          cleanup();
          if (activeTransitionRef.current?.cancel === cleanup) {
            activeTransitionRef.current = null;
          }
        }
      });
  };

  return [theme, toggleTheme];
}
