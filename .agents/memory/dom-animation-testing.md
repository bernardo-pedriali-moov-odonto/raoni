---
name: Animações nos testes de interface
description: Limitação do Happy DOM ao testar Framer Motion com animações de saída.
---

Nos testes DOM com Framer Motion, desative a implementação Web Animations incompleta do Happy DOM removendo a propriedade `Element.prototype.animate`; atribuir `undefined` não é suficiente.

**Why:** O Happy DOM rejeita animações pendentes no encerramento, causando `AbortError` depois dos testes. O Framer detecta suporte pela existência da propriedade, não pelo seu valor.

**How to apply:** Somente no ambiente de testes de interface, antes de importar Framer Motion. Manter animações reais no aplicativo e verificar visualmente a apresentação.
