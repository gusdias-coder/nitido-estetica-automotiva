"use client";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  ZoomIn,
  ZoomOut,
  ArrowDown,
  ChevronsLeftRight,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useOrder } from "./store";
import { notes, services } from "./catalog";
import { automotiveAssets as path } from "./assets";
export function Action() {
  const { order } = useOrder();
  return (
    <Link className="btn" href="/orcamento">
      {order.items.length ? "Revisar pedido" : "Montar orçamento"}{" "}
      <ArrowUpRight size={20} />
    </Link>
  );
}
export function MobileAction() {
  const [visible, show] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".hero")!;
    const observer = new IntersectionObserver(([entry]) =>
      show(entry.boundingClientRect.bottom < 0),
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);
  return visible ? (
    <div className="floating">
      <Action />
    </div>
  ) : null;
}
export function Hero() {
  const [index, set] = useState(0);
  const photo = useRef<HTMLDivElement>(null);
  const touch = useRef<[number, number] | null>(null);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let disposed = false;
    let cleanup = () => {};
    async function animate() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.matchMedia();
      context.add(media.media, () => {
        gsap.utils.toArray<HTMLElement>("section h2").forEach((title) => {
          gsap.from(title, {
            y: 14,

            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: { trigger: title, start: "top 94%", once: true },
          });
        });
        gsap.from(".spot", {
          scale: 0.65,

          stagger: 0.085,
          duration: 0.45,
          ease: "back.out(1.5)",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: ".car", start: "top 80%", once: true },
        });
        gsap.from(".compare .divider svg", {
          rotation: -70,
          scale: 0.6,
          duration: 0.6,
          ease: "back.out(1.4)",
          clearProps: "transform",
          scrollTrigger: { trigger: ".compare", start: "top 78%", once: true },
        });
        gsap.fromTo(
          photo.current,
          { "--zoom": 1 },
          {
            "--zoom": 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          },
        );
        gsap.fromTo(
          ".serviceImage",
          { clipPath: "inset(0 14% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            ease: "none",
            scrollTrigger: {
              trigger: "#servicos",
              start: "top 95%",
              end: "top 45%",
              scrub: true,
            },
          },
        );
      });
      cleanup = () => context.revert();
    }
    void animate().catch(() => {});
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);
  const [src, alt, title, emphasis, caption] = [
    [
      "lavagem-porsche",
      "Lavagem de um Porsche em uma oficina iluminada",
      "Seu carro merece",
      "esse cuidado.",
      "Lavagem detalhada",
    ],
    [
      "correcao",
      "Politriz em um para-lama preto",
      "Recupere o brilho",
      "da pintura.",
      "Polimento técnico",
    ],
    [
      "interior",
      "Interior de um Audi em couro e fibra de carbono",
      "Conforto em",
      "cada viagem.",
      "Higienização interna",
    ],
  ][index];
  return (
    <div
      id="inicio"
      className="hero"
      onTouchStart={(e) => {
        const t = e.touches[0];
        touch.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
      }}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - touch.current[0];
        if (
          Math.abs(dx) > 60 &&
          Math.abs(dx) > Math.abs(t.clientY - touch.current[1])
        )
          set((index + (dx > 0 ? 2 : 1)) % 3);
        touch.current = null;
      }}
    >
      <div className="photo" ref={photo}>
        <Image
          key={src}
          src={path + src + ".webp"}
          fill
          alt={alt}
          sizes="100vw"
          preload={index === 0}
        />
      </div>
      <div className="wrap heroInner">
        <div className="copy">
          <div className="eyebrow">Estética automotiva premium</div>
          <h1 key={src}>
            <span>{title}</span> <em>{emphasis}</em>
          </h1>
          <p>
            {
              [
                "Da lavagem à proteção da pintura, escolha os cuidados para o seu carro e monte um orçamento em poucos passos.",
                "Entenda quando o polimento pode corrigir riscos superficiais e devolver profundidade à cor.",
                "Escolha a limpeza de bancos, carpetes e acabamentos de acordo com os materiais do seu carro.",
              ][index]
            }
          </p>
          <div className="actions">
            <Action />
            <a href="#servicos">
              Ver serviços <ArrowDown size={17} />
            </a>
          </div>
        </div>
        <div className="heroFoot">
          <div className="caption" key={src}>
            <i
              aria-hidden="true"
              className={"bi bi-" + ["droplet", "stars", "car-front"][index]}
            />
            {caption}
          </div>
          <div
            className="flex items-center gap-3"
            role="group"
            aria-label="Fotos do veículo"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                set((index + (e.key === "ArrowLeft" ? 2 : 1)) % 3);
              }
            }}
          >
            <b aria-live="polite">0{index + 1}</b>
            <div className="track">
              <div style={{ width: ((index + 1) * 100) / 3 + "%" }} />
            </div>
            03
            <button
              aria-label="Foto anterior"
              onClick={() => set((index + 2) % 3)}
            >
              <ArrowLeft size={19} />
            </button>
            <button
              aria-label="Próxima foto"
              onClick={() => set((index + 1) % 3)}
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export function Compare() {
  const [value, set] = useState(50);
  const [playing, play] = useState(false);
  const [snap, setSnap] = useState(false);
  const [zoom, magnify] = useState(false);
  return (
    <div className="comparison">
      <div className="compare" data-snap={snap} hidden={playing}>
        <Image
          fill
          src={path + "depois.webp"}
          sizes="(max-width:760px) 100vw, 55vw"
          alt="Lanterna e pintura cobertas pela espuma da pré-lavagem"
        />
        <div
          className="before"
          style={{ clipPath: "inset(0 " + (100 - value) + "% 0 0)" }}
        >
          <Image
            fill
            sizes="(max-width:760px) 100vw, 50vw"
            src={path + "antes.webp"}
            alt="A mesma lanterna antes de aplicar a espuma"
          />
        </div>
        <div className="divider" style={{ left: value + "%" }}>
          <ChevronsLeftRight />
        </div>
        <input
          type="range"
          aria-label="Proporção antes da espuma"
          value={value}
          onChange={(e) => {
            setSnap(false);
            set(+e.target.value);
          }}
        />
        <button
          onClick={() => {
            setSnap(true);
            set(100);
          }}
        >
          Antes
        </button>
        <button
          onClick={() => {
            setSnap(true);
            set(0);
          }}
        >
          Depois
        </button>
        <button
          className="zoom"
          aria-pressed={zoom}
          aria-label="Ampliar pintura"
          onClick={() => magnify(!zoom)}
        >
          {zoom ? <ZoomOut size={21} /> : <ZoomIn size={21} />}
        </button>
      </div>
      {playing && (
        <video
          controls
          playsInline
          autoPlay
          muted
          src={path + "espuma.mp4"}
          aria-label="Aplicação de espuma na lanterna e na pintura"
        />
      )}
      <button className="inline" onClick={() => play(!playing)}>
        <i
          aria-hidden="true"
          className={playing ? "bi bi-sliders" : "bi bi-play-circle"}
        />
        {playing ? "Voltar à comparação" : "Ver a aplicação em vídeo"}
      </button>
    </div>
  );
}
export function Guide() {
  const [active, set] = useState(0);
  const { order, update } = useOrder();
  const visuals = [
    "lavagem",
    "interior",
    "correcao",
    "pintura",
    "microfibra",
    "estudio",
  ];
  const icons = [
    "droplet",
    "car-front",
    "stars",
    "shield-check",
    "gem",
    "palette",
  ];
  const needIds = [0, 1, 2, 3, 3, -1];
  const current = Math.max(0, active);
  return (
    <div className="guide">
      <div>
        {services.map((name, i) => (
          <div key={name}>
            <button
              className="row"
              aria-expanded={active === i}
              onClick={() => set(active === i ? -1 : i)}
            >
              <i aria-hidden="true" className={"bi bi-" + icons[i]} />
              {i === 3 ? "Película de proteção (PPF)" : name}
              <ChevronDown />
            </button>
            {active === i && (
              <div className="pb-6">
                <p>{notes[i]}</p>
                <Link
                  href={i === 3 || i === 5 ? "#protecao" : "/orcamento"}
                  className="inline"
                  onClick={() => {
                    if (i !== 3 && i !== 5)
                      update({
                        need: needIds[i],
                        items: [...new Set([...order.items, i])],
                      });
                  }}
                >
                  {i === 3
                    ? "Escolher peças"
                    : i === 5
                      ? "Testar acabamentos"
                      : "Adicionar ao orçamento"}{" "}
                  <ArrowRight size={18} />
                </Link>
              </div>
            )}
          </div>
        ))}
        <Link
          href="/orcamento"
          className="inline help"
          onClick={() => update({ need: 4 })}
        >
          <i className="bi bi-chat-dots" aria-hidden="true" />
          Ainda tenho dúvida
        </Link>
      </div>
      <div className="serviceImage">
        <div className="relative h-full">
          <Image
            key={current}
            alt={
              [
                "Lavagem com espuma",
                "Bancos e painel em couro",
                "Politriz em uso",
                "Detalhe do farol e capô",
                "Acabamento com microfibra",
                "Carro grafite em estúdio",
              ][current]
            }
            src={path + visuals[current] + ".webp"}
            fill
            sizes="(max-width:760px) 100vw, 50vw"
          />
        </div>
      </div>
    </div>
  );
}
