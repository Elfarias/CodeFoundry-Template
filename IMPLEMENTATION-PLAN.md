# Plano de Execução — {{PROJECT_NAME}}

## 1. Propósito

Este plano define as etapas, entregáveis, critérios de conclusão e gates do projeto. O estado de cada etapa é registrado no `PROJECT-TRACKER.md`; os procedimentos de sessão e autorização estão no `EXECUTION-GUIDE.md`.

Alterar este plano somente quando estratégia, sequência ou critérios mudarem.

## 2. Princípios de execução

- Uma etapa só avança após o gate correspondente ser aprovado pelo Product Owner.
- Processo proporcional: projetos pequenos podem combinar etapas, desde que a decisão seja registrada no tracker (Seção 9).
- Evidência antes de conclusão: nada é "pronto" sem saída verificável (`npm run quality`, testes, artefato revisado).
- Ações de Nível D (commit, push, merge, deploy, publicação, exclusão) exigem aprovação explícita imediatamente antes.

## 3. Etapas

### Etapa 0 — Ideação

- **Objetivo:** entender o problema, o público e a proposta de valor.
- **Recursos BMad:** `/bmad-brainstorming`, `/bmad-forge-idea`, `/bmad-product-brief`, `/bmad-prfaq`, `/bmad-deep-recon` (pesquisa).
- **Entregáveis:** product brief em `_bmad-output/planning-artifacts/`; Seção 2 do tracker preenchida.
- **Gate G0:** problema, público, escopo e fora do escopo aprovados.

### Etapa 1 — Requisitos

- **Objetivo:** transformar a ideia em requisitos testáveis.
- **Recursos BMad:** `/bmad-prd`, `/bmad-spec`, `/bmad-agent-pm`.
- **Entregáveis:** PRD e/ou spec com IDs `REQ-*` e critérios `AC-*` (modelo em `docs/specs/SPEC-TEMPLATE.md`; padrão em `QUALITY-ENGINEERING.md`).
- **Gate G1:** requisitos e critérios de aceitação aprovados.

### Etapa 2 — Arquitetura e UX

- **Objetivo:** decidir stack, estrutura, integrações e experiência.
- **Recursos BMad:** `/bmad-architecture`, `/bmad-ux`, `/bmad-agent-architect`, `/bmad-agent-ux-designer`.
- **Entregáveis:** documento de arquitetura; `docs/handbook/01-conexoes-e-fluxo.md` e `02-configuracoes-e-env.md` atualizados; revisão da DEC-006 (stack).
- **Gate G2:** arquitetura e UX aprovadas.

### Etapa 3 — Planejamento

- **Objetivo:** quebrar o trabalho em entregas pequenas e verificáveis.
- **Recursos BMad:** `/bmad-create-epics-and-stories`, `/bmad-sprint-planning`.
- **Entregáveis:** épicos, histórias com critérios de aceite, plano de sprint.
- **Gate G3:** plano de entrega aprovado.

### Etapa 4 — Implementação incremental

- **Objetivo:** entregar uma história por vez, com testes.
- **Recursos BMad:** `/bmad-build`, `/bmad-agent-dev`, `/bmad-correct-course` (quando o plano mudar).
- **Entregáveis:** código em `src/`, testes `*.test.ts`, `docs/handbook/03-guia-de-falhas.md` atualizado quando houver integrações.
- **Gate G4 (por história):** critérios de aceite atendidos e `npm run quality` verde.

### Etapa 5 — Qualidade e revisão

- **Objetivo:** revisão independente e consolidação da qualidade.
- **Recursos BMad:** `/bmad-code-review`, `/bmad-review`, `/bmad-qa-generate-e2e-tests`, `/bmad-retrospective`.
- **Entregáveis:** achados de revisão tratados, cobertura (`npm run test:coverage`), retrospectiva.
- **Gate G5:** revisão e qualidade aceitas.

### Etapa 6 — Publicação

- **Objetivo:** documentar e publicar.
- **Recursos:** `/bmad-walkthrough`, README, GitHub, deploy conforme arquitetura.
- **Entregáveis:** README atualizado, release/tag, push e deploy (todos Nível D).
- **Gate G6:** publicação autorizada pelo PO.

## 4. Fora do escopo inicial

> Preencher na Etapa 0.

## 5. Critérios de sucesso do projeto

> Preencher na Etapa 1 a partir dos requisitos aprovados.

## 6. Controle de mudanças

Mudanças de estratégia, sequência ou critérios devem ser registradas como decisão (Seção 9 do tracker) antes de alterar este plano.
