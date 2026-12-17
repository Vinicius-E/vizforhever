---
name: "frontend-paired"
description: "Skill única de frontend do Vinicius: junta o melhor de ui-ux-pro-max, landing-page-design, scroll-craft, frontend-design, GSAP, performance e testes, nas etapas da PAIRED. Use em qualquer interface web."
---

# Frontend PAIRED

A skill-mãe de frontend. Ela **decide** e **coordena**; as skills especialistas continuam sendo as fontes de detalhe. Quando duas skills discordam, vale o que está escrito aqui (seção 3). Quando o pedido explícito do usuário ou o manual da marca discordam desta skill, **o usuário e a marca ganham**.

Regra que nunca muda (da PAIRED): a IA propõe e acelera; o engenheiro decide, valida, testa e é dono do resultado.

## 1. Padrões da casa

- **Stack padrão:** React + TypeScript + Tailwind + shadcn/ui (Vite para SPA, Next.js quando houver SEO ou SSR). Sempre detectar a stack do projeto antes (`package.json`); nunca assumir.
- **Idioma:** interface em português do Brasil, salvo pedido contrário.
- **Ícones:** um único conjunto SVG por projeto. Phosphor por padrão; Lucide quando o projeto já usa shadcn. Nunca emoji como ícone e nunca Material Icons.
- **Nada inventado:** preços, números, depoimentos, logos e garantias só se vierem do usuário ou de fonte real. Faltou? Placeholder marcado (`{{preco}}`). Em demo fictícia, números críveis (não redondos) e nomes coerentes com o setor.
- **Separar o que EXISTE do que é PLANEJADO** em relatórios e copy.

## 2. O fluxo, etapa por etapa da PAIRED

Modo **Produção** para projeto real; modo **Rápido** para protótipo, teste ou estudo (pula o que não estiver marcado HIGH). Não avançar de etapa sem sinal explícito do engenheiro.

### P — Problema (briefing)
Perguntar só o que falta, **numa leva só**. Se o usuário delegar ("usa seu critério"), escrever o briefing como "decidido por delegação" e seguir.
1. O que é e para quem? (com as palavras do usuário)
2. Qual a **única ação principal**? (comprar, cadastrar, agendar...)
3. O que o visitante precisa acreditar no fim?
4. Principais objeções / por que hoje não converte.
5. De onde vem o tráfego? (anúncio, busca, redes, e-mail)
6. Que materiais já existem? (marca, fotos, vídeos, provas reais)
7. Clima em 3 a 5 palavras e até 3 referências de qualquer meio (filme, revista, loja), não "sites que gosto".
8. Qual o **um** momento que a pessoa deve lembrar?

Saída: escopo em Deve / Deveria / Poderia / Fora.

### A — Análise (plano de design antes de código)
1. **Context Flags** de frontend, cada um N/A, LOW ou HIGH: Acessibilidade, Performance, SEO, Privacidade/LGPD, Pagamento/paywall, Animação pesada/3D, i18n.
2. **Sistema de design compacto** (de frontend-design + ui-ux-pro-max):
   - Cor: 4 a 6 hex nomeados, em tokens de 3 camadas (primitivo → semântico → componente).
   - Tipo: família(s) e papéis, escala de texto.
   - Layout: conceito em uma frase + wireframe ASCII + alinhamento.
   - Princípio: o que torna esta página única e **o único lugar onde vamos ousar**.
   - Se o projeto tem `design-system/<projeto>/MASTER.md`, ler e respeitar. Para gerar do zero, usar o buscador da **ui-ux-pro-max** (`--design-system`) como ponto de partida, nunca como resposta final.
3. **Teste do genérico:** se o plano se parece com o que sairia para qualquer página parecida, revisar e dizer o que mudou.
4. Para landing: estrutura (seção 4) e tipo de layout escolhido com o porquê. Para página-experiência: jornada em 4 a 7 batidas e curva de sensação (seção 5).
5. Estratégia de teste e orçamento de performance.
Termina com **PRONTO PARA IMPLEMENTAR** ou **BLOQUEADO (motivo)**.

### I — Implementação
- Seção por seção (hero → benefícios → como funciona → prova → FAQ → CTA final), nunca reescrever a página inteira a cada iteração.
- HTML semântico real (`header`, `nav`, `main`, `section`, `footer`), texto real em markup, nunca texto embutido em imagem.
- Tokens como variáveis CSS / tema do Tailwind; zero hex solto em componente; zero tamanho arbitrário (`text-[19px]`).
- Todo elemento interativo com estados: hover, ativo, foco visível, carregando (skeleton com a forma real), vazio (convite à ação), erro (inline e específico), desabilitado.
- Testes junto com o código (seção 8). Se uma premissa da Análise quebrar, **parar e reportar**, não redesenhar em silêncio.

### R — Revisão (portão de qualidade)
Rodar a seção 9 inteira. Achados classificados em BLOQUEIA / ALTO / MÉDIO / BAIXO / OPCIONAL; preferência de estilo nunca é BLOQUEIA. Veredito: APROVA / APROVA COM MUDANÇAS / NÃO.

### E/D — Explicar e documentar
Handoff curto: telas e componentes com nome final, tokens, breakpoints, estados, interações e animações, casos de borda. Docs só se o trabalho durar além da conversa.

## 3. Conflitos entre as skills e a decisão tomada

| Tema | O que dizem | Decisão aqui |
|---|---|---|
| Gradiente no título | landing-page-design manda gradiente no H1; scroll-craft e frontend-design tratam como sinal de IA | **Sem gradiente em texto** por padrão. Ênfase por peso e tamanho. Só usar se a marca/briefing pedir. |
| Fontes | landing fixa Geist/Manrope/Poppins e proíbe Inter/Roboto/Arial; frontend-design pede escolha pelo assunto | Fonte da marca, se existir. Senão, escolher pelo assunto. Para produto/SaaS sem direção, Geist ou Manrope são o fallback seguro. Nunca Inter/Roboto/Arial/Open Sans como escolha automática. |
| Quantas famílias | landing: uma; scroll-craft e frontend-design: até duas | **Uma por padrão; no máximo duas e bem diferentes** (display + texto). Mono só para código e dados. Sem itálico decorativo e sem peso 900. |
| Animação de entrada | landing: toda seção sobe e aparece; frontend-design: fade-up em toda seção é genérico | **Um momento orquestrado** por página + reveals discretos só onde ajudam a ler. Movimento que responde a ação do usuário é sempre bem-vindo. |
| Seção "tagline palavra por palavra" | landing: obrigatória; scroll-craft: variedade acima de tudo | **Padrão opcional**, não obrigatório. Usar quando for o pico emocional da página. |
| Hífen no texto | landing proíbe qualquer hífen (regra pensada para inglês) | Em PT-BR o hífen gramatical fica (bem-vindo, e-mail). **Proibido travessão/traço como pontuação** (— e " - "): usar ponto, vírgula, dois-pontos ou parênteses. |
| Fundo | landing: fundo sempre chapado; scroll-craft: mundo fotográfico | Fundo de cor chapado; profundidade vem de foto, camadas e sombra com deslocamento, não de degradê. |
| Paleta escura | landing tem lista fixa de pretos; frontend-design avisa que "quase preto + acento ácido" é clichê | Paleta nasce do assunto. Evitar os 5 clichês de IA (seção 6). |
| Duração de animação | ui-ux-pro-max: 150–300 ms; landing: 500 ms em layout | Micro-interação 150–300 ms; mudança de layout/posição 400–600 ms; reveal 600–800 ms. Saída mais rápida que entrada. Curva base `cubic-bezier(0.22,1,0.36,1)`, nunca `linear`/`ease` padrão. |
| Larguras de teste | Kit antigo: 375/768/1280; landing: 390 | **375 (ou 390), 768, 1280 e 1440.** |
| Contadores 01/06, eyebrow em tudo, "role para baixo" | scroll-craft e frontend-design proíbem | Proibidos, salvo quando o conteúdo é de fato uma sequência (passo a passo). Eyebrow no máximo 1 a cada 3 seções. |

## 4. Landing page (o que converte)

Uma oferta → um público → **uma ação principal**. Detalhe completo em `landing-page-design`.
- **Acima da dobra:** título (resultado + público), subtítulo (como e para quem), CTA com verbo + o que ganha, um sinal de prova, visual do produto. Nenhum CTA competindo.
- **Meio:** problema → solução, 3 a 5 benefícios por resultado, como funciona em 3 passos, prova ao lado da afirmação.
- **Fim:** FAQ (6 a 12), reversão de risco (teste grátis, cancela quando quiser), CTA final igual ao do topo.
- **Tipos:** A clássico, B história longa, C conversão mínima, D comparação. Escolher e justificar.
- **Copy específica:** "Relatório semanal de 4 horas para 15 minutos", nunca "otimize seu fluxo". Palavras banidas: revolucionar, turbinar, de ponta, sem esforço, leve ao próximo nível, de classe mundial.
- **Hero:** título e subtítulo com largura máxima ~680 px e quebras de linha onde o pensamento quebra; `text-wrap: balance` em títulos e `pretty` no corpo (sem palavra órfã).
- **Paywall/planos:** preço total e renovação visíveis, cancelamento fácil, fechar sem esforço; nada de contagem regressiva falsa, escassez inventada ou recusa escondida (`paywall-sem-dark-patterns`).
- **Ship:** links de privacidade e termos, 404 com a marca, validação de formulário, favicon, `<title>`/meta/og:image, alt em toda imagem com sentido, link "pular para o conteúdo", consentimento de cookies quando exigido, item atual marcado na navegação, nenhum link para `#`.
- **SEO:** página só de anúncio = `noindex`; página perene = título, meta, links internos e FAQ em pergunta e resposta (com schema quando fizer sentido).

## 5. Página-experiência (scroll premium)

Quando o briefing pede algo memorável e não só conversor, seguir `scroll-craft` (motor, scripts e referências ficam lá). O essencial:
- **Jornada em 4 a 7 batidas** (reconhecimento, tensão, virada, substância, opções, compromisso); seção que não serve a uma batida sai.
- **Curva de sensação antes dos efeitos**, com **um pico só**, o maior espaço de scroll e silêncio antes dele.
- **Variedade:** pelo menos 4 famílias de efeito e nunca a mesma duas vezes seguidas; no máximo 2 trechos de vídeo controlado pelo scroll.
- **Hero em camadas** (fundo, assunto, primeiro plano, atmosfera) movendo em ritmos diferentes, com o título sempre legível; composição própria para celular.
- **Mundo fotográfico** por padrão (nada de diorama de massinha como padrão).
- **Um movimento-assinatura** feito só para este site.
- Final que resolve, não que some no rodapé.
- Assets: fotos/vídeos do cliente primeiro; gerar com `higgsfield` ou kie.ai só quando faltar, com o mesmo preâmbulo de estilo em todos os prompts. 3D: `blender-3d` ou `planta-3d-tour`.

## 6. Direção visual (anti "cara de IA")

Os 5 clichês de página gerada, a evitar quando o briefing deixa o eixo livre:
1. fundo creme quente + serifa alta + acento terracota;
2. quase preto + um único acento verde-ácido ou vermelhão;
3. layout de jornal com filetes finos e cantos retos;
4. kit de cards SaaS iguais, mesmo raio e mesma sombra cinza em tudo, degradê como enfeite;
5. etiqueta em CAIXA ALTA espaçada acima de todo título, "A · B · C", "PALAVRA — trecho", seta "→" em todo botão.

Também evitar: destacar uma palavra do título com outra cor/itálico, texto centralizado em toda seção, brilho neon, sombra colorida sem deslocamento, `transition: all`.

Usar: **ousadia em um lugar só** e o resto disciplinado; a estrutura visual (borda, numeração, divisória) só quando carrega informação.

**Escalas (do landing-page-design):**
- Tipo na escala do Tailwind (`text-xs` a `text-9xl`) com estilos nomeados (Heading 1–6, Title 1–5, Body 1–6, Button, Caption). Corpo 16 px, entrelinha ~1,5, linhas com menos de 80 caracteres.
- Espaçamento só em: 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 px.
- Raio aninhado: interno = externo − folga (quando a folga < 32 px e o resultado > 2).
- Borda em volta toda ou nenhuma (nunca só de um lado no card).
- Botão principal: 8 px vertical, 12 px horizontal no mínimo; alvo de toque ≥ 44×44 px.

**Navegação:** barra compacta, translúcida com blur; ícone de menu que se transforma; menu mobile em painel de altura total com itens entrando em sequência (60 ms cada, total ≤ 400 ms); voltar previsível; deep link.

**Formulários:** rótulo visível (nunca só placeholder), erro ao lado do campo, texto de ajuda, validação inline.

## 7. Movimento

- Só `transform`, `opacity` e `clip-path`; nunca `top/left/width/height`.
- `prefers-reduced-motion` sempre respeitado: trocar movimento por mudança simples de opacidade ou estado final.
- Reveals com `IntersectionObserver`, `whileInView` ou ScrollTrigger; nunca `scroll` sem throttle.
- Animações com mais de 2 passos, scroll, texto dividido ou mudança de layout: **GSAP** pela `gsap-animacoes` (timeline, ScrollTrigger, SplitText com `autoSplit`, Flip, `useGSAP` com limpeza, `gsap.matchMedia`).
- Bibliotecas de animação e 3D carregadas depois do conteúdo principal.

## 8. Performance e testes (obrigatório em modo Produção)

- **Performance** pela `performance-web-react`: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1; imagem do hero sem lazy e com `fetchpriority="high"`; AVIF/WebP com `srcset`; largura e altura em toda mídia; divisão por rota; JS inicial de landing ≤ ~170 KB comprimido. Medir antes e depois, sem número não há ganho.
- **Testes** pela `testes-frontend-react`: componente com Vitest + Testing Library + MSW (consultas por papel e rótulo, estados carregando/vazio/erro/sucesso); E2E com Playwright nos fluxos de dinheiro e acesso, em desktop e celular; todo bug corrigido ganha teste.

## 9. Portão de qualidade (antes de dizer "pronto")

Abrir no navegador de verdade e guardar evidência:
- [ ] Capturas em 375/390, 768, 1280 e 1440; sem overflow horizontal, sem texto cortado, ação principal visível na primeira tela do celular.
- [ ] Fluxo principal percorrido, incluindo estados de vazio e erro; console sem erros.
- [ ] Só teclado: Tab/Shift+Tab/Enter/Esc, foco sempre visível e em ordem lógica, sem armadilha.
- [ ] WCAG 2.1 AA: contraste ≥ 4,5:1 texto e ≥ 3:1 componentes (medido no pixel final, inclusive sobre foto); todo controle com nome acessível; erro descrito em texto, não só cor; zoom 200%.
- [ ] Nota automática de acessibilidade (axe/Lighthouse) ≥ 85, com a lista de falhas.
- [ ] Movimento reduzido testado.
- [ ] Lighthouse mobile com LCP/INP/CLS anotados.
- [ ] Testes rodados, com a saída mostrada.
- [ ] Microcopy revisado (seção 10) e nenhum fato inventado.
- [ ] Para página de scroll: varredura do scroll em várias posições + celular real ou aviso de que não foi testado em aparelho.

Dizer com clareza o que foi verificado e o que **não** foi. Falha relatada sem maquiagem.

## 10. Texto da interface (PT-BR)

- Botão = verbo + objeto ("Agendar corrida", "Começar teste grátis"); nunca "Enviar" ou "Saiba mais" soltos.
- A ação mantém o nome no fluxo todo: "Publicar" gera "Publicado".
- Erro = o que houve + o que fazer ("O arquivo passou de 20 MB. Envie um menor."); sem pedir desculpa, sem culpar o usuário, sem exclamação.
- Estado vazio = convite à primeira ação.
- Mesmo termo para a mesma coisa; sem jargão técnico; frases curtas e na voz ativa; títulos e botões com só a primeira letra maiúscula.

## 11. Quando abrir cada especialista

| Preciso de... | Skill |
|---|---|
| Base de estilos, paletas, fontes, presets por stack | `ui-ux-pro-max` (buscador) |
| Tokens em 3 camadas, especificação de componentes | `design-system` |
| Componentes shadcn/Tailwind, tema, dark mode | `ui-styling` |
| Identidade, logo, banners, imagens para redes | `design`, `brand`, `banner-design` |
| Regras completas de landing e conversão | `landing-page-design` |
| Página premium guiada por scroll (motor e scripts) | `scroll-craft` |
| Animações GSAP | `gsap-animacoes` |
| Velocidade da página | `performance-web-react` |
| Testes de componente e E2E | `testes-frontend-react` |
| Do Figma para o código | `figma:figma-design-to-code` |
| Melhorar algo que ficou genérico | `elevate` |
| Segurança de headers, CSP, cookies | `https-hardening` |
| Dados pessoais no formulário | `privacidade-lgpd` |

Esta skill substitui, no dia a dia, as duplicadas: `design-critique`, `design-handoff`, `accessibility-review`, `accessibility-checks-automaticas`, `ux-copy`, `visual-qa-browser`, `responsive-screenshots` e `browser-test-loop` (o conteúdo delas está nas seções 2, 9 e 10).