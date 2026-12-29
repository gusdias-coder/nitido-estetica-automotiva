"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { useOrder } from "../store";
import {
  maxYear,
  validYear,
  whatsapp,
  sizes,
  services,
  needs,
  notes,
  suggestions,
  finishes,
  parts,
  changeItem,
  estimate,
  money,
  price,
  validDate,
  today,
} from "../catalog";

export default function Quote() {
  const { order, update, details, edit } = useOrder();

  const [photos, attach] = useState<File[]>([]);
  const [status, report] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);
  const { items, need, size, areas, finish } = order;
  const { model, year, date, period, note } = details;
  const badYear = !validYear(year);
  const step =
    badYear || size < 0
      ? 0
      : details.step === "2" && (items.length || need === 4)
        ? 2
        : ["1", "2"].includes(details.step)
          ? 1
          : 0;
  const badDate = date && !validDate(date);
  const vehicle = [sizes[size], model, year].filter(Boolean).join(" ");
  const lines = items.map((id) => {
    const extra =
      id === 3
        ? areas.map((i) => parts[i]).join(", ")
        : id === 5
          ? finishes[finish]
          : "";
    return [
      services[id],
      extra,
      price(id, size) ? money(price(id, size)) : "Sob avaliação",
    ]
      .filter(Boolean)
      .join(" · ");
  });
  const message = [
    "Olá! Gostaria de um orçamento para " + vehicle + ".",
    needs[need],
    note.trim(),
    ...lines,
    estimate(order) + " (simulação)",
    "Preferência de data e turno — " +
      (date ? date.split("-").reverse().join("/") : "A combinar") +
      " · " +
      period,
    "Podem avaliar e confirmar a disponibilidade?",
  ]
    .filter(Boolean)
    .join("\n");
  async function share() {
    const payload = { text: message, files: photos };
    try {
      if (!navigator.canShare?.(payload)) {
        report(
          "Este navegador não compartilha fotos. Anexe os arquivos diretamente na conversa.",
        );
        return;
      }
      await navigator.share(payload);
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError"))
        report("Não foi possível compartilhar. Anexe as fotos na conversa.");
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      report("Pedido copiado.");
    } catch {
      field.current?.select();
      report("Selecione e copie o texto acima manualmente.");
    }
  }
  function go(n: number) {
    attach([]);
    edit({ step: String(n) });
    report("");
    window.scrollTo(0, 0);
  }
  return (
    <section
      className="wrap quote"
      onChange={(e) => {
        if ((e.target as HTMLInputElement).type !== "file") report("");
      }}
    >
      <small>Simulação · Etapa {step + 1} de 3</small>
      <h1 key={step}>
        {
          ["Veículo e objetivo", "Serviços e estimativa", "Agenda e revisão"][
            step
          ]
        }
      </h1>
      <div className="progressTrack" aria-hidden="true">
        <div style={{ transform: "scaleX(" + (step + 1) / 3 + ")" }} />
      </div>
      <div className="guide">
        <div>
          {step === 0 && (
            <>
              <h3>Porte do veículo</h3>
              <div className="chips">
                {sizes.map((name, i) => (
                  <button
                    key={name}
                    aria-pressed={i === size}
                    onClick={() => update({ size: i })}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <label>
                Modelo (opcional)
                <input
                  value={model}
                  onChange={(e) => edit({ model: e.target.value })}
                />
              </label>
              <label>
                Ano (opcional)
                <input
                  aria-invalid={badYear}
                  inputMode="numeric"
                  maxLength={4}
                  value={year}
                  onChange={(e) =>
                    edit({ year: e.target.value.replace(/\D/g, "") })
                  }
                />
              </label>
              {badYear && (
                <p role="alert">Informe um ano entre 1886 e {maxYear}.</p>
              )}
              <label>
                Estado do carro e problema (opcional)
                <textarea
                  rows={3}
                  maxLength={400}
                  placeholder="Ex. Risco na porta direita, sem amassado"
                  value={note}
                  onChange={(e) => edit({ note: e.target.value })}
                />
              </label>
              <h3 className="mt-8">Objetivo</h3>
              <div className="chips">
                {needs.map((name, i) => (
                  <button
                    key={name}
                    aria-pressed={i === need}
                    onClick={() => update({ need: i })}
                  >
                    {name}
                  </button>
                ))}
              </div>
              {suggestions[need]?.map((id) => (
                <div key={id}>
                  <p>{notes[id]}</p>
                  <button
                    className="inline"
                    onClick={() => update(changeItem(order, id))}
                  >
                    {items.includes(id) ? "Remover" : "Adicionar"}{" "}
                    {services[id]}
                  </button>
                </div>
              ))}
            </>
          )}
          {step === 1 && (
            <>
              {services.map((service, i) => (
                <label className="row" key={service}>
                  <input
                    type="checkbox"
                    checked={items.includes(i)}
                    onChange={() => update(changeItem(order, i))}
                  />
                  <span>
                    <i
                      aria-hidden="true"
                      className={
                        "bi bi-" +
                        [
                          "droplet",
                          "car-front",
                          "stars",
                          "shield-check",
                          "gem",
                          "palette",
                        ][i]
                      }
                    />{" "}
                    {service}
                  </span>
                  <span className="ml-auto">
                    {price(i, size) ? money(price(i, size)) : "Sob avaliação"}
                  </span>
                </label>
              ))}
              <Link className="inline" href="/#protecao">
                Escolher áreas e acabamentos <ArrowRight />
              </Link>
              <label>
                <input
                  type="checkbox"
                  checked={need === 4}
                  onChange={() => update({ need: need === 4 ? -1 : 4 })}
                />
                Ainda tenho dúvida
              </label>
            </>
          )}
          {step === 2 && (
            <>
              <label>
                Data preferida (opcional)
                <input
                  type="date"
                  min={today()}
                  value={date}
                  onChange={(e) => edit({ date: e.target.value })}
                />
              </label>
              {badDate && <p role="alert">Escolha uma data futura.</p>}
              <label>
                Turno
                <select
                  value={period}
                  onChange={(e) => edit({ period: e.target.value })}
                >
                  {["A combinar", "Manhã", "Tarde"].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <p>
                Horário de Brasília. A data é uma preferência. Se quiser, anexe
                fotos do carro na conversa do WhatsApp.
              </p>
              <label>
                Fotos do veículo (opcional)
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={(e) => {
                    report("");
                    const files = Array.from(e.target.files ?? []);
                    if (
                      files.length > 4 ||
                      files.some(
                        (file) =>
                          !["image/jpeg", "image/png", "image/webp"].includes(
                            file.type,
                          ) || file.size > 5000000,
                      )
                    ) {
                      attach([]);
                      e.target.value = "";
                      report(
                        "Selecione até quatro imagens JPG, PNG ou WebP de até 5 MB cada.",
                      );
                      return;
                    }
                    attach(files);
                  }}
                />
              </label>
              <p className="fine">
                Até 4 fotos de 5 MB cada. As fotos ficam só nesta etapa e não
                são salvas.
              </p>
              {photos.length > 0 && (
                <button className="inline" disabled={!!badDate} onClick={share}>
                  Compartilhar pedido com fotos
                </button>
              )}
              <label>
                <span>
                  <i className="bi bi-whatsapp" aria-hidden="true" /> Pedido
                  para WhatsApp
                </span>
                <textarea ref={field} readOnly value={message} rows={10} />
              </label>
            </>
          )}
          <div className="actions mt-8">
            {step > 0 && <button onClick={() => go(step - 1)}>Voltar</button>}
            {step < 2 ? (
              <button
                className="btn"
                disabled={
                  step === 0 ? size < 0 || badYear : !items.length && need !== 4
                }
                onClick={() => go(step + 1)}
              >
                Continuar <ArrowRight size={18} />
              </button>
            ) : whatsapp && !badDate ? (
              <a
                className="btn"
                href={whatsapp + "?text=" + encodeURIComponent(message)}
              >
                <i className="bi bi-whatsapp" aria-hidden="true" /> Continuar no
                WhatsApp
              </a>
            ) : (
              <button className="btn" disabled={!!badDate} onClick={copy}>
                <i className="bi bi-copy" aria-hidden="true" /> Copiar pedido
              </button>
            )}
          </div>
          {step === 2 && !whatsapp && !badDate && (
            <a
              className="inline mt-4"
              href={"https://wa.me/?text=" + encodeURIComponent(message)}
            >
              <i className="bi bi-whatsapp" /> Compartilhar texto no WhatsApp
            </a>
          )}
          {step === 2 && !whatsapp && (
            <p className="fine">
              Demonstração sem número oficial. Escolha o destinatário ao
              compartilhar.
            </p>
          )}
          <p role="status">{status}</p>
        </div>
        <aside aria-live="polite">
          <h3>
            <i className="bi bi-receipt" aria-hidden="true" /> Seu pedido
          </h3>
          <p>{vehicle || "Selecione o porte do veículo"}</p>
          {needs[need]}
          {lines.map((line, i) => (
            <div className="row" key={line}>
              {line}
              <button
                aria-label={"Remover " + services[items[i]]}
                onClick={() => {
                  update(changeItem(order, items[i]));
                  report("");
                  if (step === 2 && items.length === 1 && need !== 4) go(1);
                }}
              >
                <X size={17} />
              </button>
            </div>
          ))}
          <p>{size >= 0 && estimate(order)}</p>
          <div className="fine">
            Valores simulados. A equipe confirma o preço após a avaliação.
          </div>
        </aside>
      </div>
    </section>
  );
}
