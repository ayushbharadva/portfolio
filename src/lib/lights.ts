export const lightsOn = () => document.documentElement.dataset.theme !== "dark";

/** Switches the site between light and dark and remembers it. The new colours open out from the given point. */
export function setLights(on: boolean, from?: { x: number; y: number }) {
  const theme = on ? "light" : "dark";
  const apply = () => {
    document.documentElement.dataset.theme = theme;
  };
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Private windows can refuse storage; the page still switches.
  }

  if (!from || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
  const { x, y } = from;
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document
    .startViewTransition(apply)
    .ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.3, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
      ),
    )
    .catch(() => {}); // The browser skips the animation when the tab is hidden; the colours still change.
}
