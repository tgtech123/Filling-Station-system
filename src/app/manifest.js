// Web App Manifest — served by Next.js at /manifest.webmanifest.
// Makes FuelDesk installable from the browser on Android, iOS, Windows,
// macOS, ChromeOS and tablets (Chrome, Edge, Samsung Internet, Safari).
export default function manifest() {
  return {
    id: "/",
    name: "FuelDesk — Filling Station Management",
    short_name: "FuelDesk",
    description: "Filling Station Management System",
    start_url: "/",
    scope: "/",
    display: "standalone",
    display_override: ["window-controls-overlay", "standalone"],
    orientation: "any",
    background_color: "#ffffff",
    theme_color: "#1d4ed8",
    categories: ["business", "finance", "productivity"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
