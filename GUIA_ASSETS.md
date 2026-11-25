# Guia de assets — Raoni Odontologia Estética

## Corpo clínico

As informações ficam em `client/src/config/siteConfig.ts`. A seção é exibida quando `showTeamSection` está ativado.

| Profissional | Cargo | Registro | Foto pública | Arquivo no projeto |
| --- | --- | --- | --- | --- |
| Dr. Lucas Antonio Ianoni | Cirurgião-Dentista | CRO-SP 145814 | `/images/equipe-02.jpg` | `client/public/images/equipe-02.jpg` |
| Dra. Thais Limara Caramella Rodrigues Alves | Cirurgiã-Dentista | CRO-SP 182535-PV | `/images/equipe-01.jpg` | `client/public/images/equipe-01.jpg` |
| Dra. Verônica Paula do Nascimento | Cirurgiã-Dentista | CRO-SP 177272-PV | `/images/equipe-03.jpg` | `client/public/images/equipe-03.jpg` — foto ainda não fornecida |

### Fotos e fallback

- Usar fotografias profissionais autorizadas, preferencialmente em proporção 4:5, com o rosto próximo à parte superior do enquadramento.
- As fotos são apresentadas com `object-cover` e `object-top`, sem distorção.
- Enquanto a foto da Dra. Verônica não for fornecida, o card exibe um fundo em tons de areia, as iniciais **VN** e a indicação “Foto profissional em breve”. Não usar foto de outra pessoa ou retrato gerado.
- O mesmo fallback aparece se qualquer foto não puder ser carregada.
- Para adicionar a foto da Dra. Verônica, salvar o arquivo em `client/public/images/equipe-03.jpg`. Não é preciso alterar o cadastro; a imagem será usada no próximo carregamento da página.
- Os três cards ficam lado a lado em telas grandes, em duas colunas em telas intermediárias e empilhados no celular.

### Dados profissionais pendentes

- Completar a especialidade de cada profissional somente após confirmação. Os cargos atuais são “Cirurgião-Dentista” e “Cirurgiã-Dentista”, conforme informado.
- Substituir `[INSERIR MINI BIO PROFISSIONAL]` por uma biografia aprovada de cada profissional. Não inventar formação, títulos ou experiência.
- Confirmar se **Dr. Lucas Antonio Ianoni, CRO-SP 145814**, é o responsável técnico da clínica. O comentário `// [CONFIRMAR SE É O RT DA CLÍNICA]` permanece junto ao campo `technicalResponsible.name`.
- O rodapé usa `technicalResponsible` diretamente. A identificação informada será exibida enquanto a confirmação estiver pendente.
- Não incluir CPF ou outros dados pessoais.
