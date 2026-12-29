"use client";
import Link from "next/link";
import { automotiveAssets } from "./assets";
import { useState } from "react";
import { ArrowUpRight, Plus, Check, Eye, EyeOff } from "lucide-react";
import { parts, finishes, toggle, sizes } from "./catalog";
import { useOrder } from "./store";
// Coordenadas na foto de estúdio em uma grade de 900 × 600.
const regions = [
  {
    x: 565,
    y: 275,
    d: "M385 258 Q510 251 576 253 Q660 253 677 292 L501 298 Q459 262 385 258Z",
  },
  {
    x: 335,
    y: 245,
    d: "M315 250 Q314 236 341 235 Q355 234 359 255 L321 259Z M569 233 L588 238 L589 249 L582 248Z",
  },
  {
    x: 614,
    y: 359,
    d: "M421 297 L444 298 L446 313 Q562 343 681 307 L695 323 L705 371 L712 383 L622 392 L429 399 Q428 329 421 297Z",
  },
  {
    x: 477,
    y: 306,
    d: "M444 297 L535 298 L533 316 L445 312Z M651 294 L677 292 L682 305 L652 310Z",
  },
  {
    x: 298,
    y: 312,
    d: "M244 250 L313 255 L320 261 L355 257 L387 261 L387 284 Q356 307 359 371 L252 345 Q246 296 225 282Z",
  },
  {
    x: 411,
    y: 192,
    d: "M275 204 Q352 174 487 191 L513 198 Q450 191 364 199 Q342 181 275 204Z",
  },
];
export default function Protection() {
  const { order, update } = useOrder();
  const [preview, set] = useState<number | null>(null);
  const [original, showOriginal] = useState(false);
  const [wrap, mode] = useState(false);
  const color = preview ?? order.finish;
  const { areas, items } = order;
  function select(areas: number[]) {
    mode(false);
    showOriginal(false);
    update({
      areas,
      items: areas.length
        ? [...new Set([...items, 3])]
        : items.filter((id) => id !== 3),
    });
  }
  function confirm() {
    update({ finish: color, items: [...new Set([...items, 5])] });
  }
  return (
    <div className="configurator">
      <div className="car">
        <svg viewBox="145 123 620 350" aria-label="Hyundai NPX1 em estúdio">
          <image
            href={automotiveAssets + "estudio.webp"}
            width="900"
            height="600"
          />
          {!original && wrap && color >= 0 && (
            <>
              <defs>
                <clipPath id="paint">
                  <path
                    d="M217 267 L269 205 Q343 172 487 191 L513 198 Q432 191 364 199 L385 258 Q510 251 576 253 Q660 253 677 292 L501 298 L444 297 L445 312 L534 316 L534 311 L652 307 L652 295 L677 292 L694 326 L699 339 L685 337 L679 324 L440 348 L444 377 L487 376 L476 390 L444 392 L428 381 Q415 270 373 308 Q355 324 359 371 L252 345 Q246 261 214 306Z M238 249 L359 255 L349 200 L281 204Z"
                    clipRule="evenodd"
                  />
                </clipPath>
                <filter id="tint" colorInterpolationFilters="sRGB">
                  <feColorMatrix type="saturate" values="0" />
                  <feComponentTransfer>
                    <feFuncR
                      type="table"
                      tableValues={
                        [
                          "0 .15 .28 .52 .86",
                          "0 .41 .69 .83 1",
                          "0 .06 .13 .39 .93",
                        ][color]
                      }
                    />
                    <feFuncG
                      type="table"
                      tableValues={
                        [
                          "0 .16 .29 .53 .88",
                          "0 .43 .71 .85 1",
                          "0 .21 .4 .65 .97",
                        ][color]
                      }
                    />
                    <feFuncB
                      type="table"
                      tableValues={
                        [
                          "0 .17 .3 .54 .89",
                          "0 .46 .74 .88 1",
                          "0 .46 .78 .94 1",
                        ][color]
                      }
                    />
                  </feComponentTransfer>
                </filter>
              </defs>
              <image
                key={color}
                href={automotiveAssets + "estudio.webp"}
                width="900"
                height="600"
                filter="url(#tint)"
                clipPath="url(#paint)"
              />
            </>
          )}
          {!original &&
            !wrap &&
            regions.map(({ d }, i) => (
              <path
                key={d}
                d={d}
                pathLength="1"
                id={"ppf-" + i}
                role="button"
                aria-label={"Proteger " + parts[i]}
                tabIndex={0}
                aria-pressed={areas.includes(i)}
                onClick={() => select(toggle(areas, i))}
                onKeyDown={(e) => {
                  if (["Enter", " "].includes(e.key)) {
                    e.preventDefault();
                    select(toggle(areas, i));
                  }
                }}
                fill="transparent"
                stroke="transparent"
                strokeWidth="2"
              />
            ))}
        </svg>
        {!original &&
          !wrap &&
          regions.map(({ x, y }, i) => (
            <button
              type="button"
              key={i}
              tabIndex={-1}
              aria-label={parts[i]}
              title={parts[i]}
              aria-pressed={areas.includes(i)}
              className="spot"
              style={{
                left: ((x - 145) / 620) * 100 + "%",
                top: ((y - 123) / 350) * 100 + "%",
              }}
              onClick={() => select(toggle(areas, i))}
            >
              {areas.includes(i) ? <Check /> : <Plus />}
            </button>
          ))}
        <button
          className="original"
          aria-pressed={original}
          aria-label="Ver foto original"
          title="Ver foto original"
          onClick={() => showOriginal(!original)}
        >
          {original ? <EyeOff /> : <Eye />}
        </button>
      </div>
      <p className="summaryLine" aria-live="polite">
        {areas.map((i) => parts[i]).join(", ") || "Nenhuma peça selecionada"}
      </p>
      <div className="settings">
        <h3>Pacotes de PPF</h3>
        <p>
          Parcial cobre faróis e retrovisores. Frontal inclui também capô e
          para-choque. As seis áreas acrescentam portas e teto, sem cobrir a
          carroceria inteira.
        </p>
        <div className="chips">
          <button onClick={() => select([1, 3])}>Parcial</button>
          <button onClick={() => select([0, 1, 2, 3])}>Frontal</button>
          <button onClick={() => select(parts.map((_, i) => i))}>
            6 áreas
          </button>
          <button onClick={() => select([])}>Limpar</button>
        </div>
        <div className="grid sm:grid-cols-2">
          {parts.map((name, i) => (
            <label key={name}>
              <input
                type="checkbox"
                checked={areas.includes(i)}
                onChange={() => select(toggle(areas, i))}
              />
              {name}
            </label>
          ))}
        </div>
        <details
          open={wrap}
          onToggle={(e) => {
            mode(e.currentTarget.open);
            showOriginal(false);
          }}
        >
          <summary>Testar envelopamento</summary>
          <div className="chips">
            {finishes.map((name, i) => (
              <button
                key={name}
                aria-pressed={color === i}
                onClick={() => {
                  showOriginal(false);
                  set(i);
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <p>
            Prévia parcial. Confirme a cor com uma amostra física. Feche para
            voltar ao PPF.
          </p>
          <button className="inline" disabled={color < 0} onClick={confirm}>
            {order.finish === color && color >= 0
              ? "Incluído no pedido"
              : "Confirmar acabamento"}
          </button>
        </details>
        <p className="fine">
          Preço sob avaliação{" "}
          {order.finish >= 0 ? " · " + finishes[order.finish] : ""}
        </p>
        <label>
          Porte do seu veículo
          <select
            value={order.size}
            onChange={(e) => update({ size: Number(e.target.value) })}
          >
            <option value="-1">Escolher depois</option>
            {sizes.map((name, i) => (
              <option key={name} value={i}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <Link href="/orcamento" className="btn mt-6">
          {areas.length || order.finish >= 0
            ? "Adicionar ao orçamento"
            : "Montar orçamento"}
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </div>
  );
}
