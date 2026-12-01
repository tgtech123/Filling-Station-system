"use client";
import { useEffect, useState } from "react";

// Floating "Install FuelDesk" button.
// - Chrome/Edge/Android: clicking opens the browser's native install dialog.
// - iPhone/iPad Safari (no install API): clicking shows Add-to-Home-Screen steps.
// - Hidden when running as the installed app, after a successful install,
//   or once the user clicks "Already installed" (remembered on this device).
const DISMISS_KEY = "fd_install_dismissed";

const isStandalone = () =>
  window.matchMedia("(display-mode: standalone)").matches ||
  window.matchMedia("(display-mode: window-controls-overlay)").matches ||
  window.navigator.standalone === true;

const isIOS = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

export default function InstallAppButton() {
  const [deferred, setDeferred] = useState(null);
  const [visible, setVisible] = useState(false);
  const [ios, setIos] = useState(false);
  const [showIosHelp, setShowIosHelp] = useState(false);

  useEffect(() => {
    if (isStandalone() || localStorage.getItem(DISMISS_KEY) === "1") return;

    if (isIOS()) {
      setIos(true);
      setVisible(true);
    }

    const onPrompt = (e) => {
      e.preventDefault();
      setDeferred(e);
      setVisible(true);
    };
    const onInstalled = () => {
      localStorage.setItem(DISMISS_KEY, "1");
      setVisible(false);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const hide = () => {
    localStorage.setItem(DISMISS_KEY, "1");
    setVisible(false);
  };

  const install = async () => {
    if (ios) return setShowIosHelp((v) => !v);
    if (!deferred) return;
    deferred.prompt();
    const { outcome } = await deferred.userChoice;
    setDeferred(null);
    if (outcome === "accepted") hide();
  };

  if (!visible) return null;

  return (
    <div
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      className="fixed bottom-4 left-4 z-[9999] flex max-w-[calc(100vw-2rem)] flex-col items-start gap-2"
    >
      {showIosHelp && (
        <div className="rounded-xl bg-white p-3 text-sm text-gray-800 shadow-lg ring-1 ring-gray-200 dark:bg-gray-800 dark:text-gray-100 dark:ring-gray-700">
          Tap the <b>Share</b> button <span aria-hidden>⬆️</span> in Safari, then choose{" "}
          <b>Add to Home Screen</b>.
        </div>
      )}
      <div className="flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3 shadow-lg ring-1 ring-gray-200 dark:bg-gray-800 dark:ring-gray-700">
        <button
          onClick={install}
          className="flex items-center gap-2 rounded-full bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
        >
          <img src="/icons/icon-192.png" alt="" className="h-5 w-5 rounded bg-white" />
          Install FuelDesk
        </button>
        <button
          onClick={hide}
          className="text-xs text-gray-500 underline hover:text-gray-700 dark:text-gray-400"
        >
          Already installed
        </button>
      </div>
    </div>
  );
}
