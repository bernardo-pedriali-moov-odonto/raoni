---
name: Proteção no servidor de prévia
description: Comportamento do Vite ao bloquear requisições a arquivos privados.
---

O Vite registra requisições bloqueadas pela política de acesso a arquivos como erros no logger. Esse evento não significa que o servidor deve encerrar.

**Why:** A verificação de proteção dos contatos revelou que uma requisição proibida pode derrubar toda a prévia quando o logger encerra o processo para qualquer erro. O bloqueio correto deve responder 403 e preservar a disponibilidade da página.

**How to apply:** Ao ajustar a segurança da prévia, verifique tanto a recusa do arquivo quanto a disponibilidade da página após a recusa. Em configurações de middleware, confirme que as restrições de arquivos chegaram às opções efetivamente usadas pelo servidor.
