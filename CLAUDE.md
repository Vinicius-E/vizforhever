# VIZFORHEVER Fotografia: instruções para o Claude

Este é o site de fotografia de retratos do Heverton Salvador (https://vizforhever.pages.dev). O site de portfólio 3D é outro projeto, no repositório `vizforhever3d`. Leia isto antes de qualquer mudança.

## Quem decide
- O Heverton decide o conteúdo e o visual. O Claude propõe, faz, testa e explica.
- Explique em linguagem simples, sem jargão. Interface e respostas em português do Brasil.
- Antes de começar uma mudança, mostre um plano curto e espere o ok.

## Regras que não mudam
- Nunca inventar clientes, depoimentos, números, preços ou prêmios. Hoje os valores são "sob consulta"; só mude se o Heverton passar os valores.
- Só publicar fotos de pessoas que autorizaram o uso da imagem. Na dúvida, pergunte antes de colocar uma foto ou um nome novo.
- Nenhuma foto gerada ou alterada por IA no portfólio: só fotos do Heverton.
- Nunca pedir nem digitar senhas ou códigos de 2FA. Logins são feitos pelo dono da conta.
- Pedir confirmação antes de publicar, mexer no domínio, apagar algo ou gastar dinheiro.
- Sem travessão como pontuação nos textos do site. Botões com verbo ("Agendar pelo WhatsApp").
- Nunca colocar senha, token ou chave no repositório. Ele é público, e tudo que está nele também fica acessível pelo endereço do site.

## Como o site é feito
- Site estático, sem etapa de montagem: tudo está no `index.html` (HTML, CSS e JavaScript no mesmo arquivo). Edite o `index.html` direto.
- Imagens em `img/`, em WebP, com o mesmo nome em vários tamanhos: `nome-480.webp`, `nome-960.webp`, `nome-1080.webp` (às vezes `-640` e `-1440`). Ao trocar uma foto, gere todos os tamanhos e mantenha o `srcset` e o `alt`.
- `og.jpg` (1200 x 630) é a imagem que aparece quando o link é compartilhado no WhatsApp.
- Fontes: Bodoni Moda (títulos) e Hanken Grotesk (texto), pelo Google Fonts.
- Seções: abertura, seleção para o lançamento do estúdio, portfólio com filtros (Estúdio, Casais, Profissional, Externos e pré-wedding), sobre, como funciona (6 passos), bastidores e agendar.

## Antes de dizer "pronto"
1. `python scripts/verifica.py` com `VERIFICAÇÃO: OK`.
2. Abrir o site no navegador e olhar em 375, 768, 1280 e 1440 px de largura: nada cortado, nada vazando para os lados, botões funcionando, filtros do portfólio funcionando.
3. Conferir que o console do navegador não mostra erros.
4. Mostrar a evidência (saída do comando e capturas). Se algo falhou, dizer o que falhou.

## Fluxo de trabalho
- `main` é o que está no ar em https://vizforhever.pages.dev. Nada vai direto para a `main`.
- Cada mudança: criar um ramo, fazer a mudança, testar, enviar o ramo e abrir um pull request.
- O Cloudflare Pages cria uma prévia para cada ramo em `https://<nome-do-ramo>.vizforhever.pages.dev`.
- O Heverton olha a prévia no celular e no computador e aprova. Só então o pull request entra na `main`. Depois, apague o ramo.
- Para voltar uma versão: Cloudflare Pages, Deployments, versão anterior, Rollback.

## Skills deste projeto (em `skills/`)
Cada pasta em `skills/` tem um `SKILL.md`. Leia o da skill certa antes de agir e siga os passos dela, sem esperar que peçam. Se a pasta foi copiada para `.claude/skills/`, elas também aparecem como comandos (`/nome-da-skill`).
- **paired-engineering**: o método. Etapas com portão de aprovação, modo Produção.
- **frontend-paired**: em qualquer mudança no site. Coordena visual, textos, acessibilidade, velocidade e capturas.
- **brainstorming**: quando o Heverton trouxer uma ideia, para entender o que ele quer antes de construir.
- **elevate**: quando algo parecer genérico, para melhorar sem encher de enfeite.
- **ux-copy**: textos de botões, títulos e mensagens.
- **accessibility-review**: contraste, teclado e leitor de tela.
- **responsive-screenshots**: capturas nas quatro larguras como prova.
- **verification-before-completion**: nunca dizer "pronto" sem rodar a verificação e mostrar a saída.
- **deploy-checklist**: antes de cada publicação, com caminho de volta anotado.
- **gestao-de-segredos**: antes de enviar qualquer coisa ao GitHub.
- **https-hardening**: quando um domínio próprio for ligado ao site.
- **privacidade-lgpd**: fotos e nomes de clientes são dados pessoais. Use ao colocar fotos novas e se surgir um formulário de agendamento.
