# Guia de assets — Raoni Odontologia Estética

## Corpo clínico

As informações ficam em `client/src/config/siteConfig.ts`. A seção é exibida quando `showTeamSection` está ativado.

As páginas `/clinico-geral`, `/lentes` e `/implantes` reutilizam os retratos e as fotografias da clínica já mapeados em `client/public/images/`, além do logotipo oficial existente em `client/public/brand/`. Não adicionar imagens de terceiros ou casos clínicos sem autorização expressa.

| Profissional | Cargo | Registro | Foto pública | Arquivo no projeto |
| --- | --- | --- | --- | --- |
| Dr. Lucas Antonio Ianoni | Cirurgião-Dentista | CRO-SP 145814 | `/images/equipe-02.jpg` | `client/public/images/equipe-02.jpg` |
| Dra. Thais Limara Caramella Rodrigues Alves | Cirurgiã-Dentista | CRO-SP 182535-PV | `/images/equipe-01.jpg` | `client/public/images/equipe-01.jpg` |
| Dra. Verônica Paula do Nascimento | Cirurgiã-Dentista | CRO-SP 177272-PV | `/images/equipe-03.jpg` | `client/public/images/equipe-03.jpg` — foto enviada aplicada |

### Fotos e fallback

- Usar fotografias profissionais autorizadas, preferencialmente em proporção 4:5, com o rosto próximo à parte superior do enquadramento.
- As fotos são apresentadas com `object-cover` e `object-top`, sem distorção.
- A foto enviada da Dra. Verônica está aplicada à Home e à página de Clínico Geral. Não usar foto de outra pessoa ou retrato gerado.
- O mesmo fallback aparece se qualquer foto não puder ser carregada.
- Para substituir a foto da Dra. Verônica futuramente, atualizar `client/public/images/equipe-03.jpg`, mantendo o caminho compartilhado pelas duas páginas.
- Os três cards ficam lado a lado em telas grandes, em duas colunas em telas intermediárias e empilhados no celular.

### Dados profissionais pendentes

- Completar a especialidade de cada profissional somente após confirmação. Os cargos atuais são “Cirurgião-Dentista” e “Cirurgiã-Dentista”, conforme informado.
- Substituir os placeholders de `siteConfig.team[].bio` por biografias institucionais aprovadas com foco na atuação de cada profissional. A Home continua sem minibios; as LPs exibem apenas textos aprovados, nunca os placeholders. Não inventar formação, títulos ou experiência.
- Confirmar se **Dr. Lucas Antonio Ianoni, CRO-SP 145814**, é o responsável técnico da clínica. O comentário `// [CONFIRMAR SE É O RT DA CLÍNICA]` permanece junto ao campo `technicalResponsible.name`.
- O rodapé usa `technicalResponsible` diretamente. A identificação informada será exibida enquanto a confirmação estiver pendente.
- Não incluir CPF ou outros dados pessoais.

## Landing pages e galeria

- A LP de Clínico Geral usa a foto enviada da Dra. Verônica em `/images/equipe-03.jpg`; o monograma **VN** permanece somente como proteção caso a imagem não carregue.
- A LP de Lentes usa `/images/equipe-01.jpg` e a LP de Implantes usa `/images/equipe-02.jpg`.
- As três páginas compartilham a galeria institucional com as fotos `/images/clinica-recepcao.jpg`, `/images/clinica-balcao.jpg`, `/images/clinica-consultorio.jpg` e `/images/clinica-planejamento.jpg`, incluindo lightbox.
- A Home mantém `showCases: false`. As páginas de Lentes e Implantes têm controles independentes: `showLentesCases: true` e `showImplantesCases: true`. Esses controles exibem os espaços de comparação; não autorizam publicar casos sem consentimento.
- Nenhuma imagem de caso clínico foi fornecida. Até o envio das duas fotos de cada par, exibir somente placeholders temáticos, sem simular resultados. O comparador só deve liberar a interação depois que ambas as imagens carregarem.
- Os textos de cada página e as mensagens de WhatsApp ficam em `siteConfig.landingPages` e `siteConfig.whatsappMessages`. As minibios aprovadas vêm de `siteConfig.team`, identificadas pelo CRO de cada profissional.

## Novas fotografias por especialidade

Salvar os arquivos em **`client/public/images/`**, com os nomes abaixo em minúsculas e extensão `.jpg`. No navegador, a URL começa com **`/images/`**, nunca `/public/images/`. Os caminhos ficam em `siteConfig.specialtyAssets`.

Enquanto uma imagem não carregar, o espaço mantém sua proporção e exibe um placeholder nas cores da página, ícone de câmera e o badge `Aguardando: nome-do-arquivo.jpg`. O badge aparece apenas após falha de carregamento; uma foto válida o substitui automaticamente no próximo acesso.

**Fotos recebidas e aplicadas:** `lentes-hero.jpg`, `lentes-detalhe-ceramica.jpg`, `implantes-hero.jpg`, `implantes-laboratorio.jpg` e `clinico-atendimento.jpg`.

**Ainda pendentes:** `clinico-hero.jpg` e os pares de antes/depois listados abaixo. As cinco fotos recebidas são usadas somente nos espaços correspondentes de apresentação, planejamento e atendimento; não são apresentadas como casos de antes/depois.

### Lentes — marfim e dourado, composição editorial

| Arquivo esperado | Uso | Proporção recomendada |
| --- | --- | --- |
| `lentes-hero.jpg` | Fotografia principal, enquadramento vertical | 4:5 |
| `lentes-detalhe-ceramica.jpg` | Macro de cerâmica e detalhes de naturalidade | 4:5 |
| `lentes-caso-01-antes.jpg` | Caso autorizado 01, antes | 4:3 |
| `lentes-caso-01-depois.jpg` | Caso autorizado 01, depois | 4:3, idêntica à foto anterior |
| `lentes-caso-02-antes.jpg` | Caso autorizado 02, antes | 4:3 |
| `lentes-caso-02-depois.jpg` | Caso autorizado 02, depois | 4:3, idêntica à foto anterior |

Retrato da Dra. Thais já disponível: `equipe-01.jpg`.

### Implantes — grafite profundo e dourado metálico

| Arquivo esperado | Uso | Proporção recomendada |
| --- | --- | --- |
| `implantes-hero.jpg` | Fotografia principal estrutural | 4:5 |
| `implantes-laboratorio.jpg` | Planejamento e laboratório Custom Smile | 4:3 |
| `implantes-caso-01-antes.jpg` | Reabilitação autorizada, antes | 4:3 |
| `implantes-caso-01-depois.jpg` | Reabilitação autorizada, depois | 4:3, idêntica à foto anterior |

Retrato do Dr. Lucas já disponível: `equipe-02.jpg`.

### Clínico Geral — areia e verde-sálvia mineral

| Arquivo esperado | Uso | Proporção recomendada |
| --- | --- | --- |
| `clinico-hero.jpg` | Banner acolhedor do atendimento | Panorâmica 2,15:1; recorte 16:9 no celular |
| `clinico-atendimento.jpg` | Consulta explicativa, câmera intraoral e conforto | 5:4; área central segura para recorte 4:5 no celular |

A foto enviada da Dra. Verônica **já está disponível** em `equipe-03.jpg`. Não substituí-la por uma imagem genérica ou por um placeholder.

### Publicação responsável dos casos

- Publicar somente documentação real da clínica, com as autorizações de imagem e o conteúdo clínico revisados pelo responsável.
- Usar fotos de antes/depois do mesmo caso, sem retoques que alterem o resultado e com enquadramento, escala e iluminação compatíveis.
- Para ocultar toda a área de uma especialidade, usar `showLentesCases: false` ou `showImplantesCases: false`, independentemente da outra página e da Home.
- Nota exibida abaixo das comparações: “Imagens meramente ilustrativas de casos clínicos reais documentados. Os resultados variam conforme as características biológicas e o planejamento individual de cada paciente.”
- Essa nota não substitui consentimento, validação clínica ou revisão das exigências vigentes de publicidade profissional.
