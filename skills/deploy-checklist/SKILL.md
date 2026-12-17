---
name: deploy-checklist
description: "Checklist antes de publicar: testes, segredos, migração, reversão e monitoramento. Use quando: Antes de colocar algo no ar (somente com aprovação humana)."
---

# deploy-checklist

Categoria: engenharia. Origem: kit de skills do Vinicius (adaptado para o Vizforhever 3D).

## Passos
1. Testes e build verdes.
2. Sem segredos no repositório.
3. Plano de reversão.
4. Monitoramento e saúde (healthz).
5. Comunicar e registrar a mudança.

## Checklist
- [ ] Build reprodutível
- [ ] Reversão em menos de 5 minutos
- [ ] Saúde verificada depois do deploy

## Evite
- Deploy na sexta sem monitoramento
- Publicar sem aprovação do dono
