import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./style.css";
import { Shell } from "./store";
import { automotiveAssets } from "./assets";
export const metadata = {
  metadataBase: new URL(
    process.env.SITE_URL ||
      (process.env.NEXT_PUBLIC_BASE_PATH
        ? "https://gusdias-coder.github.io"
        : "http://localhost:3000"),
  ),
  alternates: { canonical: (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/" },
  title: "NÍTIDO | Estética automotiva",
  description: "Escolha os cuidados para o seu carro e monte seu orçamento.",
  robots: { index: false, follow: false },
  openGraph: { images: [automotiveAssets + "coupe.webp"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
