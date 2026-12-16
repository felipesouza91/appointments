import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import "react-datepicker/dist/react-datepicker.css";
import { ToastContainer } from "react-toastify";
import "./globals.css";

export const metadata: Metadata = {
  title: "Slotwise — Services, on your schedule",
  description: "Organizer your appointments",
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "white" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}

        {process.env.NODE_ENV === "production" && <Analytics />}
        <ToastContainer />
      </body>
    </html>
  );
}
