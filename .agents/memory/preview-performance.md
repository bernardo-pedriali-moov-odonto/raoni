---
name: Desempenho na prévia
description: Diferença entre o peso dos ícones na prévia Vite e no build publicado.
---

Não reintroduzir catálogos inteiros de ícones apenas para usar uma marca.

**Why:** Os imports de `react-icons/fa` e `react-icons/si` exigiam aproximadamente 6 MB de JavaScript na prévia, embora o build de produção eliminasse os ícones não usados. Avaliar apenas o build não revela esse custo.

**How to apply:** Ao investigar demora para abrir a prévia, conferir também os módulos servidos pelo Vite; preservar imports pequenos ou SVGs isolados para ícones únicos.
