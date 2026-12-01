# 🧭 CodeFoundry-Template

> **Modelo virgem de projeto para desenvolvimento assistido por IA, com método, mentor e controle humano.**

[![BMad Method](https://img.shields.io/badge/Método-BMad%20v6.12.4-purple)](user_guide.md#12-referência-comandos-bmad-e-project-coach)
[![Harness](https://img.shields.io/badge/Harness-OpenCode%20%7C%20Claude%20Code-blue)](user_guide.md#2-como-ele-funciona)
[![Stack](https://img.shields.io/badge/Stack-TypeScript%20%7C%20Node.js%2022-blue)](package.json)
[![License](https://img.shields.io/badge/Licença-MIT-green.svg)](LICENSE.md)

Este repositório **não é um projeto**. É o ponto de partida de todos os seus projetos. Cada software novo nasce de uma **cópia renomeada** deste modelo, já com:

- **BMad Method:** agentes de análise, produto, UX, arquitetura e desenvolvimento, com um fluxo para cada fase.
- **Project Coach:** um mentor que conduz cada sessão, explica o porquê, exige evidências e pede sua autorização para ações críticas.
- **Gate de qualidade:** `npm run quality` (Prettier, ESLint, TypeScript e Vitest) roda localmente, no pre-commit e no CI.
- **Guardrails de segurança:** hooks do Claude Code bloqueiam o acesso ao `.env` e pedem confirmação antes de commit, push e exclusões.
- **Documentação viva:** tracker, plano de etapas e gates, handbook e modelo de especificação, todos em branco e prontos para usar.

---

## 🚀 Criar um novo projeto

**1. Obtenha o modelo** (uma vez):

```powershell
cd C:\Users\<seu-usuario>\Documents
git clone https://github.com/Elfarias/CodeFoundry-Template.git
```

**2. Gere o projeto.** O script copia o modelo para uma pasta com o nome do projeto e inicializa tudo:

```powershell
cd .\CodeFoundry-Template
powershell -ExecutionPolicy Bypass -File .\scripts\init-project.ps1 -Name "Loja Online" -Description "Loja virtual de produtos artesanais" -Destination ..
```

O resultado é `..\loja-online`, com o nome e a descrição preenchidos, Git novo na branch `main`, dependências instaladas e `npm run quality` verde. O vínculo com este repositório não vai junto.

> Prefere copiar à mão? Copie a pasta **sem** a subpasta `.git`, renomeie a cópia com o nome do projeto e rode o script dentro dela, sem `-Destination`. O passo a passo está no [Guia do Usuário](user_guide.md#4-criar-um-novo-projeto-copiar-e-renomear).

**3. Comece a trabalhar.** Abra o projeto no VS Code, rode `/project-coach` no OpenCode e escolha **RS**. O Coach lê o tracker e conduz a **Etapa 0 — Ideação**.

O commit e o push do projeto ficam com você: são ações de Nível D.

---

## 🔄 Como funciona

```mermaid
flowchart LR
    E0[0. Ideação] -->|G0| E1[1. Requisitos]
    E1 -->|G1| E2[2. Arquitetura e UX]
    E2 -->|G2| E3[3. Planejamento]
    E3 -->|G3| E4[4. Implementação]
    E4 -->|G4 por história| E5[5. Qualidade e revisão]
    E5 -->|G5| E6[6. Publicação]
```

- **Você é o Product Owner.** A IA propõe e executa. Gates, escopo, commits e publicações são decisões suas.
- **Evidência antes de conclusão.** Algo só está "pronto" quando um verificador comprova: testes verdes, `npm run quality` sem erro ou um artefato revisado.
- **A memória é o repositório.** O estado fica no `PROJECT-TRACKER.md` e no Git, não no histórico da conversa.
- **Autorização por risco:** A (consulta), B (alteração local), C (impacto relevante), D (commit, push, deploy, exclusão: aprovação explícita).

---

## 📂 O que vem no modelo

| Caminho | Função |
|---|---|
| `_bmad/`, `.agents/skills/`, `.opencode/commands/` | BMad Method + Project Coach (`/project-coach`, `/bmad-*`) |
| `.agents/rules/` | Regras de segurança, TypeScript, testes e handbook para os agentes |
| `.claude/settings.json`, `scripts/hook-guard.js` | Hooks de segurança do Claude Code (com testes) |
| `.husky/pre-commit`, `.github/workflows/ci.yml` | Gate de qualidade no commit e no CI (Node 22) |
| `PROJECT-TRACKER.md` | Estado vivo do projeto, começando em CP-00 |
| `IMPLEMENTATION-PLAN.md` | Etapas 0–6 e gates G0–G6 |
| `EXECUTION-GUIDE.md`, `PROJECT-COACH*.md` | Protocolo de sessão, autorização e contrato do Coach |
| `QUALITY-ENGINEERING.md`, `docs/specs/SPEC-TEMPLATE.md` | Padrão REQ/AC e modelo de especificação |
| `docs/handbook/` | Conexões, configuração e guia de falhas |
| `docs/templates/README.projeto.md` | README do projeto novo (o script coloca no lugar deste) |
| `scripts/init-project.ps1` | Cria e inicializa um projeto a partir do modelo |

---

## 🧰 Pré-requisitos

Windows com PowerShell, **Node.js 22+**, **Git** (com `user.name` configurado), **VS Code**, **OpenCode** e/ou **Claude Code**, e **uv** (para os scripts do BMad).

---

## 📖 Documentação

- **[Guia do Usuário](user_guide.md):** como o CodeFoundry funciona, criação de projetos, ciclo de vida, comandos e solução de problemas.
- [EXECUTION-GUIDE.md](EXECUTION-GUIDE.md): protocolo detalhado de sessão, evidências e autorização.
- [PROJECT-COACH-SPECIFICATION-v1.1.md](PROJECT-COACH-SPECIFICATION-v1.1.md): contrato do Project Coach.

---

## 🛠️ Evoluir o modelo

Melhorias que devem valer para todos os projetos futuros são feitas **neste repositório**. Projetos já criados não são atualizados automaticamente.

Para validar uma mudança no modelo, gere um projeto de teste com o script e rode `npm run quality` nele.

---

## 📝 Licença

[MIT](LICENSE.md)
