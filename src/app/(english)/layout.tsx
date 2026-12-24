import "@fontsource-variable/manrope";

import "../globals.css";
export const metadata = {
  alternates: { languages: { en: "/", id: "/id", "x-default": "/" } },
  title: "Ade Ripaldi Nuralim — Mobile Application Developer",
  description:
    "Ade Ripaldi Nuralim, Flutter developer at Duluin Group. Explore mobile, full-stack and machine learning projects in HR, fintech and identity verification.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
