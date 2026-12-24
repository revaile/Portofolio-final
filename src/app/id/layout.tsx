import "@fontsource-variable/manrope";

import "../globals.css";
export const metadata = {
  alternates: { languages: { en: "/", id: "/id", "x-default": "/" } },
  title: "Ade Ripaldi Nuralim — Mobile Application Developer",
  description:
    "Portofolio Ade Ripaldi Nuralim, pengembang Flutter di Duluin Group. Pengalaman di bidang HRIS, fintech, dan verifikasi identitas.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
