import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Force la fenêtre à remonter instantanément tout en haut (X: 0, Y: 0)
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}