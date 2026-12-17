"""Verificação do site de fotografia antes de publicar.

Confere, sem precisar de internet:
- se toda imagem, ícone e arquivo citado no index.html existe;
- se toda imagem tem texto alternativo (alt);
- se não há travessão (—) no texto visível;
- se os links de WhatsApp e Instagram continuam lá.

Uso: python scripts/verifica.py   (na pasta do projeto)
"""
import html, os, re, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
h = open(os.path.join(RAIZ, "index.html"), encoding="utf-8").read()
erros = []

refs = set()
for m in re.finditer(r'(?:src|href|content)="([^"#?]+)"', h):
    refs.add(m.group(1))
for m in re.finditer(r'srcset="([^"]+)"', h):
    for parte in m.group(1).split(","):
        refs.add(parte.strip().split(" ")[0])
for m in re.finditer(r"url\(['\"]?([^'\")]+)['\"]?\)", h):
    refs.add(m.group(1))
locais = sorted(r for r in refs if r and not re.search(r"\s", r) and not re.match(r"^(https?:|mailto:|tel:|data:|//)", r) and "." in os.path.basename(r))
faltando = [r for r in locais if not os.path.exists(os.path.join(RAIZ, r.lstrip("/")))]
erros += [f"arquivo citado e não encontrado: {r}" for r in faltando]

for tag in re.findall(r"<img\b[^>]*>", h):
    if not re.search(r'\balt="', tag):
        erros.append("imagem sem alt: " + tag[:90])

visivel = re.sub(r"(?s)<(script|style)[^>]*>.*?</\1>", "", h)
visivel = html.unescape(re.sub(r"<[^>]+>", " ", visivel))
if "—" in visivel:
    erros.append("tem travessão (—) no texto visível; troque por ponto, vírgula ou dois-pontos")

for nome, padrao in [("WhatsApp", r"wa\.me/5547996597152"), ("Instagram", r"instagram\.com/vizforhever")]:
    if not re.search(padrao, h):
        erros.append(f"link do {nome} sumiu")

print(f"Arquivos locais conferidos: {len(locais)}")
if erros:
    print("VERIFICAÇÃO: FALHOU")
    for e in erros:
        print(" - " + e)
    sys.exit(1)
print("VERIFICAÇÃO: OK")
