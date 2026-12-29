import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./style.css";
import { Shell } from "./store";
export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: "NÍTIDO | Estética automotiva",
  description: "Escolha os cuidados para o seu carro e monte seu orçamento.",
  robots: { index: false, follow: false },
  openGraph: { images: ["/images/automotive/lavagem-porsche.webp"] },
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
