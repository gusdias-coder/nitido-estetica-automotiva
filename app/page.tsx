import { MobileAction, Hero, Compare, Guide, Action } from "./home";
import Protection from "./protection";
export default function Home() {
  return (
    <>
      <Hero />
      <MobileAction />
      <div className="benefits wrap">
        {[
          ["search", "Avaliação individual", "Conforme o estado do carro"],
          ["shield-check", "Proteção por peça", "Você escolhe as áreas"],
          ["whatsapp", "Orçamento pelo WhatsApp", "Revise antes de enviar"],
        ].map(([icon, title, desc]) => (
          <div key={icon}>
            <i className={"bi bi-" + icon} aria-hidden="true" />
            <div>
              <strong>{title}</strong>
              <p>{desc}</p>
            </div>
          </div>
        ))}
      </div>
      <section id="servicos" className="wrap">
        <small>Serviços</small>
        <h2>
          Do interior à <em>pintura.</em>
        </h2>
        <p>Veja o que cada serviço inclui e quando vale a pena fazer.</p>
        <Guide />
      </section>
      <section id="resultados" className="wrap editorial">
        <div>
          <small>Antes e depois</small>
          <h2>
            A pré-lavagem <em>de perto.</em>
          </h2>
          <p>
            Antes da lavagem manual, a espuma ajuda a soltar a sujeira e reduz o
            atrito da luva com a pintura.
          </p>
          <p>
            Arraste a divisória para ver a mesma lanterna antes e depois da
            aplicação.
          </p>
          <p className="fine">Demonstração de Richard Tom · Pexels</p>
        </div>
        <Compare />
      </section>
      <section id="protecao" className="wrap">
        <small>Proteção e acabamento</small>
        <h2>
          O que <em>proteger?</em>
        </h2>
        <p>Selecione as peças na foto para montar sua proteção com PPF.</p>
        <Protection />
      </section>
      <section id="duvidas" className="wrap editorial">
        <div>
          <h2>
            Dúvidas <em>frequentes.</em>
          </h2>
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
              "A equipe ainda precisa confirmar a data e o turno.",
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
        <h2>
          Vamos cuidar do <em>seu carro?</em>
        </h2>
        <Action />
      </section>
    </>
  );
}
