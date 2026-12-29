"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, createContext, useContext } from "react";
import { Menu, X } from "lucide-react";
const links = [
  ["inicio", "Início"],
  ["protecao", "Simulador"],
  ["servicos", "Serviços"],
  ["resultados", "Processo"],

  ["duvidas", "Dúvidas"],
];
function Brand() {
  return (
    <>
      <i className="monogram" aria-hidden="true" />
      <span>
        NÍTIDO<small>ESTÉTICA AUTOMOTIVA</small>
      </span>
    </>
  );
}

import { initial, Order } from "./catalog";
const Context = createContext({
  order: initial,
  update: (_patch: Partial<Order>) => {},
  details: {
    model: "",
    note: "",
    step: "0",
    year: "",
    date: "",
    period: "A combinar",
  },
  edit: (_patch: Record<string, string>) => {},
});
export const useOrder = () => useContext(Context);
export function Shell({ children }: { children: React.ReactNode }) {
  const [order, setOrder] = useState(initial);
  const [details, setDetails] = useState({
    model: "",
    note: "",
    step: "0",
    year: "",
    date: "",
    period: "A combinar",
  });
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const home = usePathname() === "/";
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("nitido-v1");
      const savedOrder = JSON.parse(saved || "null");
      const form = JSON.parse(sessionStorage.getItem("nitido-form") || "null");
      queueMicrotask(() => {
        if (Array.isArray(savedOrder?.items) && Array.isArray(savedOrder.areas))
          setOrder(savedOrder);
        if (form) setDetails((prev) => ({ ...prev, ...form }));
      });
    } catch {}
  }, []);
  function update(patch: Partial<Order>) {
    const next = { ...order, ...patch };
    setOrder(next);
    try {
      sessionStorage.setItem("nitido-v1", JSON.stringify(next));
    } catch {}
  }
  const [active, mark] = useState("inicio");
  useEffect(() => {
    if (!home) return;
    function track() {
      const current = links
        .filter(
          ([id]) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) <
            innerHeight * 0.4,
        )
        .at(-1);
      mark(current?.[0] ?? "inicio");
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, [home]);
  const label = order.items.length ? "Revisar pedido" : "Orçamento";
  return (
    <Context.Provider
      value={{
        order,
        update,
        details,
        edit: (patch) => {
          const next = { ...details, ...patch };
          setDetails(next);
          try {
            sessionStorage.setItem("nitido-form", JSON.stringify(next));
          } catch {}
        },
      }}
    >
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            menu.current?.focus();
          }
        }}
      >
        <div className="wrap flex items-center justify-between">
          <Link href="/" className="brand" onClick={() => setOpen(false)}>
            <Brand />
          </Link>
          <nav
            aria-label="Principal"
            className={open ? "open" : ""}
            onClick={() => setOpen(false)}
          >
            {links.map(([id, name]) => (
              <Link
                key={id}
                href={"/#" + id}
                aria-current={home && active === id ? "location" : undefined}
              >
                {name}
              </Link>
            ))}
          </nav>
          <Link
            className="headerAction"
            href={home ? "/orcamento" : "/"}
            onClick={() => setOpen(false)}
          >
            <i
              aria-hidden="true"
              className={home ? "bi bi-calculator" : "bi bi-arrow-left"}
            />
            {home ? label : "Início"}
          </Link>
          <button
            className="menu"
            ref={menu}
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="conteudo">{children}</main>
      <footer className="wrap flex justify-between items-center flex-wrap gap-5">
        <Link className="brand" href="/">
          <Brand />
        </Link>
        <Link href="/#servicos">Serviços</Link>
        <Link href="/orcamento">Orçamento</Link>
        <span>Projeto conceitual por Site.on</span>
      </footer>
    </Context.Provider>
  );
}
