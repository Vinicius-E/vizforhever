# Guia do Heverton: como mexer no site de fotografia

Este guia é para você continuar o site de fotografia (https://vizforhever.pages.dev) com o Claude ajudando. É o mesmo jeito do site 3D: as regras ficam no `CLAUDE.md` e as habilidades, que chamamos de skills, na pasta `skills`. O Claude lê tudo sozinho.

## 1. Aceitar o convite
O Vinicius convidou a sua conta **Vizforhever** para o repositório `Vinicius-E/vizforhever`. Aceite pelo e-mail do GitHub ou em https://github.com/Vinicius-E/vizforhever/invitations

## 2. Instalar (se ainda não instalou para o site 3D)
- **Git para Windows**: https://git-scm.com/download/win
- **Python 3.12 ou mais novo**: https://www.python.org/downloads/ (marque "Add Python to PATH")
- **Claude Code**: siga as instruções em https://docs.claude.com
- **ImageMagick** (para preparar fotos novas): https://imagemagick.org/script/download.php#windows

## 3. Baixar o projeto
No Git Bash:

    cd ~/Documents
    git clone https://github.com/Vinicius-E/vizforhever.git
    cd vizforhever
    mkdir -p .claude && cp -r skills .claude/skills

A última linha faz as skills aparecerem como comandos no Claude Code. Antes de cada sessão, puxe as novidades com `git pull`.

## 4. Pedir mudanças ao Claude
1. Abra a pasta `vizforhever` no Claude Code.
2. Peça com detalhe, por exemplo: `/paired-engineering quero trocar a foto da abertura pela do ensaio da Hadassa e colocar o ensaio novo da Maria no portfólio, na categoria Estúdio`.
3. O Claude mostra um plano curto. Você diz ok ou pede ajustes.
4. Ele faz, roda `python scripts/verifica.py` e mostra capturas no celular e no computador.

Para fotos novas, deixe os arquivos numa pasta e diga ao Claude onde estão. Ele gera os tamanhos certos (480, 960 e 1080 px em WebP).

## 5. Ver a prévia e publicar
1. Peça ao Claude para enviar a mudança num ramo novo e abrir um pull request.
2. Em 1 ou 2 minutos aparece a prévia em `https://NOME-DO-RAMO.vizforhever.pages.dev`.
3. Gostou? Aprove o pull request no GitHub. O site oficial atualiza sozinho.
4. Deu errado depois de publicar? No Cloudflare Pages: Deployments, versão anterior, Rollback.

## 6. As skills
| Skill | Para que serve, em uma frase |
| --- | --- |
| paired-engineering | O método: entender, planejar, esperar seu ok, fazer, revisar e explicar. |
| frontend-paired | Cuida de qualquer mudança no site: visual, textos, acessibilidade, velocidade e capturas. |
| brainstorming | Transforma uma ideia solta num pedido claro, com perguntas e opções. |
| elevate | Melhora o que parece genérico, cortando o que sobra. |
| ux-copy | Textos de botões, títulos e avisos em bom português. |
| accessibility-review | Confere se todo mundo consegue usar o site. |
| responsive-screenshots | Fotos da tela em celular, tablet e computador como prova. |
| verification-before-completion | O Claude só diz "pronto" depois de testar e mostrar. |
| deploy-checklist | Conferência antes de publicar, com caminho para voltar. |
| gestao-de-segredos | Nenhuma senha ou chave vai para o GitHub. |
| https-hardening | Segurança do endereço, quando você ligar um domínio próprio. |
| privacidade-lgpd | Fotos e nomes de clientes são dados pessoais: cuida da autorização e da lei. |

## 7. Regras do projeto
- Você decide o conteúdo e o visual.
- Só fotos de quem autorizou o uso da imagem.
- Nada de depoimentos, números ou preços inventados. Hoje os valores são "sob consulta".
- Senhas e códigos você digita, nunca o Claude.
- Publicar, apagar algo ou gastar dinheiro só com a sua confirmação.
- O repositório é público: tudo que está nele também pode ser aberto pelo endereço do site. Não coloque nada pessoal ou de clientes que não esteja no próprio site.

## 8. Ideias para evoluir (você escolhe)
- Página para cada tipo de ensaio (estúdio, casal, profissional, pré-wedding) com mais fotos.
- Galeria privada para o cliente escolher as fotos do ensaio.
- Formulário de agendamento (exige cuidado com dados pessoais).
- Domínio próprio para a fotografia.
- Carregar as fontes do próprio site, sem depender do Google Fonts (mais rápido e mais privado).
