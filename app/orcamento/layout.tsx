export const metadata = {
  title: "Simular orçamento | NÍTIDO",
  alternates: {
    canonical: (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/orcamento/",
  },
};
export default function QuoteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
