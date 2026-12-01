import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";
import ThemeProvider from "@/components/ThemeProvider";
import ThemeInitializer from "@/components/ThemeInitializer";
import InputKeyboardGuard from "@/components/InputKeyboardGuard";
import { Toaster } from "react-hot-toast";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata = {
  title: "Filling Station App",
  description: "Filling Station Management System",
  applicationName: "FuelDesk",
  // iOS/iPadOS Safari "Add to Home Screen" (Safari ignores most of the manifest)
  appleWebApp: { capable: true, title: "FuelDesk", statusBarStyle: "default" },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  formatDetection: { telephone: false },
};

// resizes-content: virtual keyboard shrinks the layout viewport so inputs
// stay visible above the keyboard instead of being covered by it
export const viewport = {
  width: "device-width",
  initialScale: 1,
  interactiveWidget: "resizes-content",
  viewportFit: "cover",
  themeColor: "#1d4ed8",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${plusJakartaSans.variable} ${manrope.variable} antialiased`}
      >
        <ThemeProvider>
          <ThemeInitializer />
          <InputKeyboardGuard />
          <ServiceWorkerRegister />
          <ClientLayout>
            {children}
            <Toaster position="top-right" reverseOrder={false} />
          </ClientLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}
