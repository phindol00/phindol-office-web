import React from "react";
import { createRoot } from "react-dom/client";
import App from "./PhindolOffice";
import "./site.css";
import { installLiquidGlass } from "./liquidGlass";

createRoot(document.getElementById("root")!).render(<App />);
installLiquidGlass();

// 서비스 워커: 두 번째 방문부터 바로 열리고 오프라인에서도 동작 (https 또는 localhost 에서만)
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => undefined);
  });
}
