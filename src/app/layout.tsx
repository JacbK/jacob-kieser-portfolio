import type { Metadata } from "next";
import { Roboto_Serif } from "next/font/google";
import "./globals.css";

const serif = Roboto_Serif({
  subsets: ["latin"],
  fallback: ["Georgia", "serif"],
});

const title = "Jacob Kieser";
const description =
  "I cofounded Contrast to build databases and infra for the future of superintelligence. Previously, I worked on data infra at Uber and Palantir.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jacobkieser.me"),
  title,
  description,
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icon.svg?v=jk2", type: "image/svg+xml", sizes: "any" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
};

// Apply a saved choice before the first paint. CSS handles the system default.
const restoreTheme = `
  try {
    const theme = localStorage.getItem("theme");
    if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
  } catch {}
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body className={`${serif.className} antialiased`}>{children}</body>
    </html>
  );
}
