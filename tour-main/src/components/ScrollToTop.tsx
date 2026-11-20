import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const scrollPositions = new Map<string, number>();

/**
 * Restores saved scroll positions for browser/in-app back navigation while
 * keeping newly pushed routes at the top of the page.
 */
export default function ScrollToTop() {
  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const saveScrollPosition = () => {
      scrollPositions.set(location.key, window.scrollY);
    };

    window.addEventListener("scroll", saveScrollPosition, { passive: true });
    return () => {
      window.removeEventListener("scroll", saveScrollPosition);
    };
  }, [location.key]);

  useEffect(() => {
    const top = navigationType === "POP" ? scrollPositions.get(location.key) ?? 0 : 0;

    window.scrollTo({
      top,
      left: 0,
      behavior: "instant" as unknown as ScrollBehavior,
    });

    setTimeout(() => {
      if (window.scrollY !== top) {
        window.scrollTo({ top, left: 0, behavior: "auto" });
      }
    }, 0);
  }, [location.key, navigationType]);

  return null;
}
