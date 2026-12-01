# Acompanhamento do Projeto — {{PROJECT_NAME}}

> **Documento vivo:** atualizar ao concluir cada checkpoint.
> **Objetivo:** preservar o estado real do projeto entre sessões e evitar perda de decisões por limite de janela de contexto.

## 1. Identificação

| Campo | Valor |
| ----- | ----- |
| Projeto | {{PROJECT_NAME}} |
| Descrição | {{PROJECT_DESCRIPTION}} |
| Product Owner | {{OWNER}} |
| Workspace | Raiz deste repositório |
| Plataforma | Windows + VS Code + OpenCode / Claude Code |
| Metodologia principal | BMad Method v6.12.4 (herdado do modelo CodeFoundry) |
| Modo de trabalho | Mentor: explicar → preparar → executar → evidenciar → validar |
| Estado geral | Em andamento |
| Criado em | {{DATE}} |
| Última atualização | {{DATE}} |

## 2. Objetivo e resultado esperado

> Preencher na Etapa 0 (Ideação). Uma ou duas frases: qual problema o projeto resolve, para quem, e como saberemos que deu certo.

- **Problema:** _a definir_
- **Público:** _a definir_
- **Resultado esperado:** _a definir_
- **Fora do escopo:** _a definir_

## 3. Decisões confirmadas e diretrizes

As decisões estão registradas na Seção 9 — Registro de decisões, fonte oficial para consulta de seu conteúdo e estado.

## 4. Estado atual comprovado

### 4.1 Ambiente

* [x] Projeto criado a partir do modelo CodeFoundry (`scripts/init-project.ps1`).
* [ ] Repositório Git inicializado na branch `main`.
* [ ] Dependências instaladas (`npm install`).
* [ ] `npm run quality` verde na base inicial.
* [ ] Primeiro commit realizado (Nível D — requer aprovação).
* [ ] Repositório remoto (GitHub) configurado, se aplicável.

**Evidência disponível:** _registrar aqui saídas de comandos, hashes de commit e resultados de testes._

### 4.2 Artefatos produzidos

| Artefato | Local | Estado |
| ----- | ----- | ----- |
| Product brief | `_bmad-output/planning-artifacts/` | Pendente |
| PRD / Spec | `_bmad-output/planning-artifacts/` ou `docs/specs/` | Pendente |
| Arquitetura | `_bmad-output/planning-artifacts/`, `docs/handbook/` | Pendente |
| Épicos e histórias | `_bmad-output/planning-artifacts/` | Pendente |

## 5. Plano macro e status

| Etapa | Entrega principal | Gate | Status |
| ----- | ----- | ----- | ----- |
| 0 — Ideação | Problema, público e proposta de valor (product brief) | G0 | Pendente |
| 1 — Requisitos | PRD / spec com REQ e critérios de aceitação | G1 | Pendente |
| 2 — Arquitetura e UX | Decisões técnicas, desenho, handbook de conexões | G2 | Pendente |
| 3 — Planejamento | Épicos, histórias e sprint | G3 | Pendente |
| 4 — Implementação | Histórias entregues com testes e `npm run quality` verde | G4 | Pendente |
| 5 — Qualidade e revisão | Code review, cobertura, retrospectiva | G5 | Pendente |
| 6 — Publicação | README, release, push / deploy | G6 | Pendente |

## 6. Próxima ação

**Etapa 0 — Ideação.** Abrir o Project Coach (`/project-coach` → **RS**) para confirmar o estado inicial e, em seguida, descrever a ideia com `/bmad-brainstorming` (ideia ainda vaga) ou `/bmad-product-brief` (ideia já clara).

Critérios do Gate G0:
- [ ] Problema e público descritos na Seção 2
- [ ] Product brief salvo em `_bmad-output/planning-artifacts/`
- [ ] Escopo inicial e fora do escopo aprovados pelo PO

## 7. Registro de checkpoints

| Checkpoint | Data | Resultado / evidência | Decisão / próximo passo |
| ----- | ----- | ----- | ----- |
| CP-00 | {{DATE}} | Projeto criado a partir do modelo CodeFoundry | Iniciar Etapa 0 (Ideação) |

## 8. Registro de problemas e riscos

| ID | Problema / risco | Impacto | Tratamento | Estado |
| ----- | ----- | ----- | ----- | ----- |
| R-001 | Documentos podem divergir do estado real do código | Perda de contexto e decisões incorretas | Atualizar tracker e documentação a cada checkpoint | Mitigação definida |
| R-002 | Automação pode executar ações críticas sem controle suficiente | Alterações indesejadas | Hooks do Claude Code + aprovação humana explícita (Nível D) | Mitigação definida |
| R-003 | Recursos de agentes variam por harness, versão e modelo | Fluxo parcial ou instável | Validar capacidade no ambiente real antes de depender dela | Aberto |

## 9. Registro de decisões

Decisões herdadas do modelo CodeFoundry (podem ser revistas com registro de substituição):

| ID | Data | Decisão | Estado | Alternativas consideradas | Motivo |
| ----- | ----- | ----- | ----- | ----- | ----- |
| DEC-001 | {{DATE}} | BMad Method é a metodologia principal de engenharia | Herdada | — | Padrão do modelo |
| DEC-002 | {{DATE}} | O usuário atua como Product Owner; decisões importantes permanecem humanas | Herdada | — | Padrão do modelo |
| DEC-003 | {{DATE}} | Não declarar execução, teste ou sucesso sem evidência observável | Herdada | — | Padrão do modelo |
| DEC-004 | {{DATE}} | Commit, push, merge, deploy, publicação e exclusões exigem aprovação humana explícita | Herdada | — | Padrão do modelo |
| DEC-005 | {{DATE}} | Documentação e Git são a memória persistente do projeto | Herdada | — | Padrão do modelo |
| DEC-006 | {{DATE}} | Stack inicial TypeScript + Node.js com gate `npm run quality` | Herdada — revisar na Etapa 2 | — | Base do modelo; trocar se a arquitetura exigir |

## 10. Protocolo de atualização deste arquivo

Atualizar este tracker sempre que ocorrer qualquer um destes eventos:

* Uma etapa ou checkpoint for concluído, bloqueado ou reaberto.
* Uma decisão de arquitetura, ferramenta, modelo ou governança for aprovada.
* Uma dependência, limitação ou risco relevante for descoberto.
* Um teste produzir evidência que altere o estado do projeto.
* O próximo passo mudar.

### Regras de integridade

* Usar `Pendente`, `Em andamento`, `Bloqueado`, `Concluído` ou `Reaberto` para status.
* Não marcar como concluído apenas porque um arquivo foi criado; validar conteúdo e funcionamento.
* Registrar evidência concreta: comando e saída, teste, arquivo verificado ou aprovação explícita.
* Distinguir fato confirmado, hipótese e decisão proposta.
* Não apagar decisões antigas; registrar a decisão substituta e sua justificativa.
* Se houver conflito entre este tracker e o estado real do repositório, inspecionar Git e arquivos antes de atualizar.

## 11. Como retomar o trabalho em uma nova sessão

1. Ler `PROJECT-TRACKER.md` integralmente.
2. Ler `IMPLEMENTATION-PLAN.md` e `EXECUTION-GUIDE.md`.
3. Inspecionar o estado atual do repositório e os arquivos relevantes.
4. Conferir o último checkpoint e suas evidências.
5. Identificar o próximo passo pendente; não repetir etapas concluídas sem motivo.
6. Informar ao usuário o estado confirmado, pendências e a próxima ação.
