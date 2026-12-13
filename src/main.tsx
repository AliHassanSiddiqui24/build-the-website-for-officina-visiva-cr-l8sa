import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { useLenisScroll } from "./lib/motion";
import "./index.css";

/**
 * MotionRoot: mounts Lenis smooth-scroll + GSAP ScrollTrigger bridge
 * globally, so every page and section benefits from premium motion
 * without the AI having to wire it per-page. See src/lib/motion.tsx.
 */
function MotionRoot({ children }: { children: React.ReactNode }) {
  useLenisScroll();
  return <>{children}</>;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <MotionRoot>
      <App />
    </MotionRoot>
  </React.StrictMode>
);
