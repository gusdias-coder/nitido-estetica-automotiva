import { portfolio } from "./portfolio";
import { whatsapp } from "./catalog";
import { Hero, Compare, Guide, Action } from "./home";
import Protection from "./protection";
export default function Home() {
  return (
    <>
      <Hero />
      <section id="protecao" className="wrap">
        <small>01 / Simulador de PPF</small>
        <h2>Escolha as peças</h2>
        <p>Toque nos pontos para incluir ou retirar peças do orçamento.</p>
        <Protection />
      </section>
      <section id="servicos" className="wrap">
        <small>02 / Diagnóstico</small>
        <h2>O que seu carro precisa?</h2>

        <Guide />
      </section>
      {portfolio.length ? (
        <div id="resultados">
          {portfolio.map((work) => (
            <section className="wrap editorial caseStudy" key={work.before}>
              <div>
                <small>Trabalho realizado</small>
                <h2>{work.vehicle}</h2>
                <p>{work.problem}</p>
                <p>{work.treatment}</p>
                <p>{work.result}</p>
                <p className="fine">{work.credit}</p>
              </div>
              <Compare work={work} />
            </section>
          ))}
        </div>
      ) : (
        <section id="resultados" className="wrap editorial">
          <div>
            <small>03 / Técnica de lavagem</small>
            <h2>Como a espuma age</h2>
            <p>
              Antes da lavagem manual, a espuma ajuda a soltar a sujeira e reduz
              o atrito da luva com a pintura.
            </p>
            <p>
              Arraste a divisória para ver a mesma lanterna antes e depois da
              aplicação. É uma etapa do processo.
            </p>
            <p className="fine">Demonstração de Richard Tom · Pexels</p>
          </div>
          <Compare />
        </section>
      )}
      <section className="wrap contact">
        <small>Estúdio · Demonstração</small>
        <h2>Antes de contratar</h2>
        <p>
          Peça uma inspeção sob luz direta, fotos de trabalhos semelhantes e uma
          proposta com material, prazo e garantia por escrito.
        </p>
        {process.env.NEXT_PUBLIC_ADDRESS && (
          <a
            className="inline"
            href={
              "https://www.google.com/maps/search/?api=1&query=" +
              encodeURIComponent(process.env.NEXT_PUBLIC_ADDRESS)
            }
          >
            <i className="bi bi-geo-alt" />
            {process.env.NEXT_PUBLIC_ADDRESS}
          </a>
        )}
        <p>{process.env.NEXT_PUBLIC_HOURS}</p>
        {process.env.NEXT_PUBLIC_REVIEWS && (
          <a className="inline" href={process.env.NEXT_PUBLIC_REVIEWS}>
            Avaliações no Google ↗
          </a>
        )}
        {whatsapp ? (
          <a
            className="btn"
            href={
              whatsapp +
              "?text=" +
              encodeURIComponent("Olá! Gostaria de avaliar meu carro.")
            }
          >
            <i className="bi bi-whatsapp" /> Falar com especialista
          </a>
        ) : (
          <p className="fine">
            A NÍTIDO é um projeto conceitual da Site.on. As fotos são
            ilustrativas e o simulador não efetua reservas.
          </p>
        )}
      </section>{" "}
      <section id="duvidas" className="wrap editorial">
        <div>
          <h2>Dúvidas frequentes</h2>
        </div>
        <div>
          {[
            [
              "Qual é a diferença entre PPF e vitrificação?",
              "O PPF é uma película que absorve pequenos impactos. A vitrificação forma uma camada que repele água e facilita a limpeza. É possível combinar os dois serviços.",
            ],
            [
              "Como funciona o orçamento?",
              "Escolha o porte do carro, marque os serviços e indique a data de preferência. Você pode revisar e copiar o pedido para o WhatsApp antes de enviá-lo.",
            ],
            [
              "O polimento remove todo risco?",
              "Depende da profundidade do risco e da espessura do verniz.",
            ],
            [
              "O que é PPF?",
              "É uma película transparente que ajuda a proteger a pintura de arranhões leves e pequenas pedras.",
            ],
            [
              "O valor é definitivo?",
              "Os preços são simulados. A equipe confirma o valor após avaliar o veículo.",
            ],
            [
              "Meu horário está reservado?",
              "Não. A demonstração apenas prepara uma mensagem com sua preferência.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="wrap flex flex-col items-center gap-6">
        <h2>Simule seu orçamento</h2>
        <Action />
      </section>
    </>
  );
}
