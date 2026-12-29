# NÍTIDO

Demonstração conceitual em Next.js, TypeScript e Tailwind. A página inicial oferece uma seleção de cuidados e o configurador em 2D. A rota /orcamento reúne o pedido em três etapas.

## Execução

Use Node 24 e npm. Execute `npm ci` e `npm run dev`. Abra http://localhost:3000. O comando `npm run build` exporta o site estático em `out/`.

## Configuração

- Edite os serviços, sugestões, preços em centavos e fatores em `app/catalog.ts`. Preserve os índices usados no configurador e invalide a chave de sessão em `app/store.tsx` se alterar a ordem.
- Para substituir imagens, atualize `public/images/automotive`, os enquadramentos em `app/style.css` e os créditos em ASSET_CREDITS.md.
- Para habilitar a abertura do WhatsApp, copie .env.example para .env.local e defina NEXT_PUBLIC_WHATSAPP com DDI, DDD e número. Refazer o build após mudar a variável. Vazio ativa cópia e compartilhamento com escolha de destinatário. O pedido registra uma preferência de agenda e preços simulados. Dados e etapa ficam em sessionStorage na aba. Fotos são temporárias e dependem do compartilhamento nativo do aparelho.
- O configurador usa a fotografia do Hyundai NPX1, regiões SVG alinhadas à carroceria e uma lista sincronizada. O ícone de olho alterna a foto original e as seleções. Os acabamentos são aproximações de cor nas áreas visíveis. O comparador mostra dois momentos de uma pré-lavagem. Para mostrar correção de pintura, será necessário um par correspondente. A integração 3D depende de um GLB licenciado com seis regiões identificadas. Ao integrar 3D, carregar sob demanda, sincronizar com as áreas atuais e preservar a vista 2D em falhas.
- O GitHub Pages publica a raiz de `main` em https://gusdias-coder.github.io/nitido-estetica-automotiva/. Depois de alterar o código, rode `npm run build`, copie o conteúdo de `out/` para a raiz com `cp -a out/. .` e envie a exportação junto com o código. Preserve `.nojekyll` para o Pages servir os arquivos de `_next/`.

## Verificação

Execute `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`. Com o servidor na porta 3000, execute `npx playwright install chromium` e `npx playwright test tests/flow.spec.ts tests/colors.spec.ts`. Para usar um Chromium existente, defina CHROMIUM com o caminho do executável. TEST_URL permite alterar a origem.

## Sistema visual

Em `app/style.css`, a navegação e o simulador usam grafite, com seções claras de leitura e ações douradas. Cada foto da abertura tem título e descrição próprios. Os links do menu acompanham a rolagem. A galeria aceita teclado e gestos horizontais.

## Referências técnicas no GitHub

- [Bootstrap Icons](https://github.com/twbs/icons) fornece os ícones da navegação, dos serviços e do orçamento.
- [GSAP](https://github.com/greensock/GSAP) coordena as animações ligadas à rolagem com ScrollTrigger.
- [Image Compare Viewer](https://github.com/kylewetton/image-compare-viewer) foi consultado como referência. O controle deslizante usa input range nativo e as duas imagens locais.

O GSAP ScrollTrigger coordena a aproximação da câmera e a máscara de serviços, com carregamento assíncrono. A rolagem também revela títulos e pontos de seleção. O comparador desliza ao usar os botões e acompanha o arraste diretamente. A seleção de peças anima o contorno, o envelopamento usa uma máscara e a barra do orçamento acompanha cada etapa. A preferência de movimento reduzido desativa esses efeitos e a varredura da luz. A ampliação da pintura e o comparador continuam disponíveis.

## Verificação da versão

Build, lint, TypeScript, três testes de lógica e cinco testes Playwright aprovados em Chromium. O fluxo por toque e teclado a 390 px cobre WebGL desligado, movimento reduzido, seleção frontal, recarga e falha de cópia. A regra color-contrast do axe foi executada na página inicial, com a seleção ativa e nas três etapas do orçamento em 360, 390, 768 e 1440 px. Nenhuma violação detectada nos elementos avaliáveis.

O teste de vídeo confirma que o tempo de reprodução avança depois do clique. O comparador e o vídeo mostram a aplicação da espuma. As imagens de divulgação são referências de bancos de mídia, sem vínculo comercial com uma oficina real.

A gravação da abertura em ambiente local com Chromium a 1440 px registrou LCP de 2,90 s durante testes paralelos e 0,59 s na repetição isolada com o servidor aquecido. CLS abaixo de 0,01 nas cinco larguras avaliadas. As medições locais não estimam o tempo em rede móvel.

## Conteúdo comercial

Preencha NEXT_PUBLIC_ADDRESS, NEXT_PUBLIC_HOURS e NEXT_PUBLIC_REVIEWS (link HTTPS para o perfil oficial) para exibir mapa, horários e avaliações. NEXT_PUBLIC_WHATSAPP habilita contato direto. Esses valores são públicos. Nenhum pedido é registrado no servidor.

Para substituir a demonstração de lavagem, adicione registros autorizados em `app/portfolio.ts` e os arquivos em `public/images/automotive/`. Use antes e depois do mesmo carro e preserve os créditos. O comparador recorta a foto em formato quadrado, então confira o enquadramento. Substitua prazos e valores ilustrativos pelos aprovados pela empresa. Mantenha noindex enquanto a marca for demonstrativa.
