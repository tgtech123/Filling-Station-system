"use client";
import { useEffect } from "react";

// Registers /sw.js so browsers offer "Install app" / "Add to Home Screen".
// Production only — a service worker in dev interferes with hot reload.
export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
  }, []);
  return null;
}
