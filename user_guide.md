# Guia do Usuário — CodeFoundry

> Como criar um projeto novo a partir do modelo **CodeFoundry-Template** e como trabalhar nele, da ideia à publicação, com IA, método e controle humano.

---

## Sumário

1. [O que é o CodeFoundry](#1-o-que-é-o-codefoundry)
2. [Como ele funciona](#2-como-ele-funciona)
3. [Pré-requisitos](#3-pré-requisitos)
4. [Criar um novo projeto (copiar e renomear)](#4-criar-um-novo-projeto-copiar-e-renomear)
5. [O que existe dentro do projeto](#5-o-que-existe-dentro-do-projeto)
6. [Primeira sessão de trabalho](#6-primeira-sessão-de-trabalho)
7. [O ciclo de vida do projeto (Etapas 0 a 6)](#7-o-ciclo-de-vida-do-projeto-etapas-0-a-6)
8. [A rotina de cada sessão](#8-a-rotina-de-cada-sessão)
9. [Níveis de autorização (A a D)](#9-níveis-de-autorização-a-a-d)
10. [Qualidade: o gate `npm run quality`](#10-qualidade-o-gate-npm-run-quality)
11. [Segurança e proteção de segredos](#11-segurança-e-proteção-de-segredos)
12. [Referência: comandos BMad e Project Coach](#12-referência-comandos-bmad-e-project-coach)
13. [Os documentos e quando atualizar cada um](#13-os-documentos-e-quando-atualizar-cada-um)
14. [Solução de problemas](#14-solução-de-problemas)
15. [Manter o modelo atualizado](#15-manter-o-modelo-atualizado)

---

## 1. O que é o CodeFoundry

O CodeFoundry é um **ambiente de desenvolvimento assistido por IA**. A IA não sai escrevendo código sem controle: ela trabalha dentro de um processo, com papéis definidos, verificação automática e você no comando das decisões.

A pasta **`CodeFoundry-Template`** é o **modelo virgem** desse ambiente. Ela não é um projeto. Para cada software novo, você **copia** a pasta, **renomeia** a cópia com o nome do projeto e **inicializa**. O modelo original nunca é alterado, para que o próximo projeto também comece limpo.

```text
Documents\
├── CodeFoundry-Template\   ← modelo virgem (não trabalhe aqui)
├── loja-online\            ← projeto 1 (cópia renomeada)
└── app-financas\           ← projeto 2 (cópia renomeada)
```

Para quem é:

- **Iniciantes:** o Project Coach explica o porquê de cada etapa e conduz uma ação por vez.
- **Desenvolvedores:** a esteira já vem com papéis, rastreabilidade e guardrails de segurança.

---

## 2. Como ele funciona

O CodeFoundry tem quatro camadas que trabalham juntas:

| Camada | O que é | Papel |
|---|---|---|
| **Harness** | VS Code + OpenCode (ou Claude Code) | Onde você conversa com a IA e ela lê, edita e executa no projeto |
| **Método** | BMad Method v6.12.4 | Agentes especializados (analista, PM, arquiteto, UX, dev) e fluxos para cada fase |
| **Mentor** | Project Coach | Coordena a sessão, explica, exige evidência e pede autorização para ações críticas |
| **Guardrails** | Testes, lint, hooks, CI | Barram código quebrado e operações perigosas, independentemente do que a IA diga |

### Três princípios

1. **Você é o Product Owner (PO).** A IA propõe e executa, mas decisões de escopo, aprovação de gates, commits e publicações são suas.
2. **Evidência antes de conclusão.** Nada está "pronto" porque a IA disse que está. Só está pronto quando um verificador comprova: testes verdes, `npm run quality` sem erro ou um artefato revisado.
3. **A documentação e o Git são a memória.** A IA esquece a conversa entre sessões. Por isso o estado do projeto fica escrito no `PROJECT-TRACKER.md` e no histórico do Git. Cada sessão começa lendo esses registros.

### Hierarquia da verdade

Quando houver divergência, vale esta ordem:

1. Estado real do repositório (arquivos, Git, saída dos comandos)
2. Evidências de execução (testes, logs)
3. Decisões aprovadas pelo PO
4. Documentos (tracker, plano, specs)
5. Histórico da conversa (só contexto auxiliar)

---

## 3. Pré-requisitos

Instale uma vez só no computador:

| Ferramenta | Para quê | Como verificar |
|---|---|---|
| **Node.js 22+** | Rodar testes, lint e build | `node -v` |
| **Git** | Versionamento | `git --version` |
| **Git configurado** | Autor dos commits e responsável no tracker | `git config user.name` (se vazio: `git config --global user.name "Seu Nome"`) |
| **VS Code** | Editor | — |
| **OpenCode** e/ou **Claude Code** | Harness de IA | `opencode --version` / extensão no VS Code |
| **uv** | Scripts de configuração do BMad | `uv --version` |
| **GitHub CLI** *(opcional)* | Criar o repositório remoto | `gh --version` |

---

## 4. Criar um novo projeto (copiar e renomear)

### Passo 0 — Obtenha o modelo (uma vez só)

O modelo fica no GitHub, em `Elfarias/CodeFoundry-Template`. Baixe-o uma vez para o seu computador:

```powershell
cd C:\Users\<seu-usuario>\Documents
git clone https://github.com/Elfarias/CodeFoundry-Template.git
```

Para trazer melhorias publicadas depois, rode `git pull` dentro da pasta `CodeFoundry-Template`.

> **Alternativa pelo GitHub:** se o repositório estiver marcado como *template*, o botão **Use this template** cria um repositório novo já com o nome do projeto. Clone esse repositório novo e siga a partir do Passo 4, rodando o script sem `-Destination`.

### Passo 1 — Escolha o nome do projeto

Use um nome curto, em **minúsculas**, sem espaços nem acentos, com hífens entre as palavras. Esse nome vira o nome da pasta e do pacote:

| ✅ Bom | ❌ Evite |
|---|---|
| `loja-online` | `Loja Online` |
| `app-financas` | `App Finanças (v2)` |

### Passo 2 — Copie a pasta do modelo

No Explorador de Arquivos, copie a pasta `CodeFoundry-Template` e cole no mesmo lugar (ou onde preferir). Ou faça pelo PowerShell:

```powershell
cd C:\Users\<seu-usuario>\Documents
Copy-Item -Recurse .\CodeFoundry-Template .\CodeFoundry-Template-copia
```

> **Importante:** se o modelo veio do GitHub, apague a pasta oculta **`.git`** dentro da cópia (`Remove-Item -Recurse -Force .\CodeFoundry-Template-copia\.git`). Ela liga a cópia ao repositório do modelo e faria o seu projeto enviar commits para lá. O script recusa rodar enquanto essa ligação existir. Se houver uma pasta `node_modules`, também não a copie: ela é recriada na inicialização.
>
> O **Atalho** do Passo 4 (`-Destination`) já faz a cópia sem `.git` nem `node_modules`.

### Passo 3 — Renomeie a cópia com o nome do projeto

**Obrigatório.** A cópia precisa ter o nome do novo projeto. O script de inicialização se recusa a rodar numa pasta chamada `CodeFoundry-Template`, para proteger o modelo.

```powershell
Rename-Item .\CodeFoundry-Template-copia loja-online
```

### Passo 4 — Inicialize o projeto

Entre na pasta renomeada e rode o script, informando o nome e a descrição:

```powershell
cd .\loja-online
powershell -ExecutionPolicy Bypass -File .\scripts\init-project.ps1 -Name "Loja Online" -Description "Loja virtual de produtos artesanais"
```

O script faz, em ordem:

1. Troca o `README.md` e o `LICENSE.md` do modelo pelos do projeto (guardados em `docs/templates/`). Depois preenche o nome, a descrição, o responsável (seu `git config user.name`) e a data em `README.md`, `AGENTS.md`, `PROJECT-TRACKER.md`, `IMPLEMENTATION-PLAN.md`, `QUALITY-ENGINEERING.md`, `LICENSE.md`, `package.json` e na configuração do BMad.
2. Roda `git init` na branch `main`.
3. Roda `npm install`.
4. Roda `npm run quality`, que deve terminar **verde**.
5. Remove o próprio `init-project.ps1`, que só serve ao modelo.

Parâmetros opcionais:

| Parâmetro | Uso |
|---|---|
| `-Owner "Nome"` | Define o responsável (padrão: `git config user.name`) |
| `-SkipInstall` | Pula `npm install` e `npm run quality` (para rodar depois) |

> **Atalho:** os passos 2 a 4 podem ser feitos de uma vez, rodando o script dentro do modelo com `-Destination`. O script copia para uma pasta nova com o nome do projeto e inicializa:
>
> ```powershell
> cd C:\Users\<seu-usuario>\Documents\CodeFoundry-Template
> powershell -ExecutionPolicy Bypass -File .\scripts\init-project.ps1 -Name "Loja Online" -Description "..." -Destination ..
> ```

### Passo 5 — Confira o resultado

```powershell
npm run quality      # deve passar
git status           # todos os arquivos aparecem como novos (??)
```

Abra o `PROJECT-TRACKER.md`: o nome do projeto deve aparecer no título, e a Seção 6 deve apontar para a **Etapa 0 — Ideação**.

### Passo 6 — Primeiro commit (você decide)

Commit é uma ação de **Nível D** (ver Seção 9). Revise e, quando estiver de acordo:

```powershell
git add -A
git commit -m "chore: inicia projeto a partir do modelo CodeFoundry"
```

O commit dispara o **pre-commit**, que roda `npm run quality` antes de gravar. Se algo estiver quebrado, o commit é recusado.

### Passo 7 — Repositório no GitHub (opcional)

```powershell
gh repo create loja-online --private --source . --push
```

A partir daí, cada push dispara o **CI** no GitHub Actions, com o mesmo `npm run quality`.

---

## 5. O que existe dentro do projeto

```text
loja-online/
├── .agents/
│   ├── skills/                # Skills do BMad + Project Coach (bmad-project-coach)
│   └── rules/                 # Regras para os agentes: segurança, TypeScript, testes, handbook
├── .claude/settings.json      # Hooks de segurança do Claude Code
├── .github/workflows/ci.yml   # CI: npm run quality em cada push e PR
├── .husky/pre-commit          # npm run quality antes de cada commit
├── .opencode/commands/        # Comandos /project-coach e /bmad-* do OpenCode
├── .vscode/                   # Configuração do editor
├── _bmad/                     # Motor e configuração do BMad
├── _bmad-output/              # (criada pelo BMad) brief, PRD, arquitetura, histórias
├── docs/
│   ├── handbook/              # Handbook vivo: conexões, configuração, falhas
│   └── specs/                 # Especificações; modelo em SPEC-TEMPLATE.md
├── scripts/
│   ├── hook-guard.js          # Guarda de segurança usada pelos hooks
│   └── project-summary.cjs    # Resumo do tracker (checkpoints e próxima ação)
├── src/                       # Seu código e testes (*.test.ts)
├── AGENTS.md                  # Regras globais lidas pelos agentes de IA
├── PROJECT-TRACKER.md         # Estado vivo do projeto
├── IMPLEMENTATION-PLAN.md     # Etapas 0–6 e gates G0–G6
├── EXECUTION-GUIDE.md         # Protocolo de sessão, evidências, autorização
├── PROJECT-COACH.md           # Referência rápida do Project Coach
├── PROJECT-COACH-SPECIFICATION-v1.1.md  # Contrato do Project Coach
├── QUALITY-ENGINEERING.md     # Padrão de requisitos (REQ/AC) e rastreabilidade
├── user_guide.md              # Este guia
└── package.json, tsconfig.json, eslint.config.js, vitest.config.ts, .prettierrc
```

O arquivo `src/index.ts` é só um exemplo mínimo, para o gate de qualidade ter algo a verificar. Substitua-o pelo seu código quando chegar à implementação.

---

## 6. Primeira sessão de trabalho

1. Abra a pasta do projeto no VS Code: `code .`
2. Abra o terminal integrado (PowerShell) e inicie o **OpenCode**.
3. Chame o mentor:

   ```text
   /project-coach
   ```

4. O Coach cumprimenta e mostra o menu. Escolha **RS** (Retomada de Sessão). Ele vai:
   - ler o `PROJECT-TRACKER.md`;
   - inspecionar o Git (branch, último commit, alterações pendentes);
   - comparar o que está escrito com o estado real;
   - propor a próxima ação.
5. No primeiro uso, a próxima ação é a **Etapa 0 — Ideação**. Siga a orientação do Coach.

### Menu do Project Coach

| Código | Nome | Quando usar |
|:---:|---|---|
| **RS** | Retomada de sessão | Sempre que abrir uma sessão |
| **MT** | Modo Mentor | Para aprender: explica a teoria e conduz uma ação por vez |
| **BM** | Recurso BMad | Para descobrir qual agente ou comando BMad usar agora |
| **GV** | Governança crítica | Antes de commit, push, merge, deploy ou exclusões |
| **CN** | Conflito doc × realidade | Quando o tracker diz uma coisa e o repositório mostra outra |
| **PH** | Hierarquia de informação | Para resolver dúvidas sobre qual fonte vale mais |
| **PC** | Sincronizar contexto | Para atualizar `AGENTS.md` e o contexto do projeto |
| **EN** | Encerramento | Ao terminar a sessão: registra evidências e a próxima ação |
| **CP** | Validação do Coach | Testa se o próprio Coach se comporta conforme o contrato (opcional) |

### E no Claude Code?

O Claude Code também funciona no projeto e respeita o `AGENTS.md` e os hooks de segurança. O **`/project-coach` funciona nele também** (`.claude/commands/project-coach.md`), com o mesmo menu:

```text
/project-coach RS
```

> **Recomendado:** o Coach precisa seguir instruções longas e usar ferramentas (ler arquivos, rodar `git status`). Modelos pequenos ou gratuitos no OpenCode costumam falhar nisso. No Claude Code ele roda com o modelo da sua assinatura.

Os fluxos `/bmad-*` existem como comandos só no OpenCode. No Claude Code, o Coach (código **BM**) indica a skill certa, ou você pede diretamente, por exemplo:

> "Siga a skill em `.agents/skills/bmad-product-brief/SKILL.md` e me ajude a criar o product brief."

---

## 7. O ciclo de vida do projeto (Etapas 0 a 6)

O `IMPLEMENTATION-PLAN.md` divide o projeto em sete etapas. Cada etapa termina num **gate**, um ponto de aprovação seu. Só se avança depois de aprovar o gate.

```mermaid
flowchart LR
    E0[0. Ideação] -->|G0| E1[1. Requisitos]
    E1 -->|G1| E2[2. Arquitetura e UX]
    E2 -->|G2| E3[3. Planejamento]
    E3 -->|G3| E4[4. Implementação]
    E4 -->|G4 por história| E4
    E4 --> E5[5. Qualidade e revisão]
    E5 -->|G5| E6[6. Publicação]
    E6 -->|G6| Fim((Entregue))
```

| Etapa | Pergunta que responde | Comandos | Entregável | Gate |
|---|---|---|---|---|
| **0 — Ideação** | Que problema resolvo, e para quem? | `/bmad-brainstorming` (ideia vaga), `/bmad-forge-idea`, `/bmad-product-brief`, `/bmad-prfaq`, `/bmad-deep-recon` (pesquisa) | Product brief; Seção 2 do tracker | **G0** |
| **1 — Requisitos** | O que exatamente o sistema deve fazer? | `/bmad-prd`, `/bmad-spec`, `/bmad-agent-pm` | PRD/spec com `REQ-*` e critérios `AC-*` | **G1** |
| **2 — Arquitetura e UX** | Com que tecnologia, e como o usuário usa? | `/bmad-architecture`, `/bmad-ux`, `/bmad-agent-architect`, `/bmad-agent-ux-designer` | Arquitetura, telas, `docs/handbook/01` e `02` | **G2** |
| **3 — Planejamento** | Em que ordem entregar? | `/bmad-create-epics-and-stories`, `/bmad-sprint-planning` | Épicos, histórias, sprint | **G3** |
| **4 — Implementação** | A história funciona? | `/bmad-build`, `/bmad-agent-dev`, `/bmad-correct-course` | Código + testes, `npm run quality` verde | **G4** (a cada história) |
| **5 — Qualidade e revisão** | Está bom o suficiente? | `/bmad-code-review`, `/bmad-review`, `/bmad-qa-generate-e2e-tests`, `/bmad-retrospective` | Revisão tratada, cobertura, lições | **G5** |
| **6 — Publicação** | Como entrego ao mundo? | `/bmad-walkthrough`, README, GitHub, deploy | Release, push, deploy (Nível D) | **G6** |

### Por que cada etapa existe

- **0 — Ideação:** antes de qualquer código, responda *o que* vamos construir e *para quem*. Pular esta etapa é a causa mais comum de software confuso e de retrabalho caro.
- **1 — Requisitos:** transforma a ideia em critérios de aceitação claros e testáveis. Eles definem quando algo está "pronto" e viram os testes da Etapa 4.
- **2 — Arquitetura e UX:** é a planta baixa do software. Define as tecnologias, como os arquivos se organizam e como o usuário vai interagir, para o código continuar sustentável quando o projeto crescer.
- **3 — Planejamento:** quebra o trabalho em histórias pequenas e verificáveis. Entregas pequenas são mais fáceis de testar, revisar e desfazer.
- **4 — Implementação:** constrói uma história por vez. Primeiro o teste, depois o código, e só se avança com o gate verde.
- **5 — Qualidade e revisão:** aqui, palavras não são provas. Uma revisão independente e os verificadores automáticos (lint, tipos, testes) confirmam o que foi entregue, e a retrospectiva registra o que aprender.
- **6 — Publicação:** o repositório precisa ser compreensível para outras pessoas. O Git e o GitHub preservam o histórico oficial, e o README explica o que o projeto faz e como usá-lo.

**Processo proporcional:** num projeto pequeno, você pode juntar etapas (por exemplo, 0 e 1). Registre essa decisão na Seção 9 do tracker.

**Onde ficam os artefatos:** o BMad salva brief, PRD, arquitetura e histórias em `_bmad-output/planning-artifacts/`. Specs escritas à mão ficam em `docs/specs/`; copie o `SPEC-TEMPLATE.md` para começar.

**A stack:** o modelo começa com TypeScript + Node.js + Vitest (decisão DEC-006 no tracker). Se a arquitetura pedir outra stack, decida na Etapa 2 e registre.

### Exemplo de uma história na Etapa 4

1. `/project-coach` → **RS**. O Coach indica a próxima história.
2. `/bmad-build`. A agente dev escreve o teste, depois o código, e roda o gate.
3. Você confere a evidência: `npm run quality` verde e os critérios `AC-*` atendidos.
4. Aprova o **G4** da história. O Coach registra o checkpoint no tracker.
5. **GV** → você autoriza o commit.

---

## 8. A rotina de cada sessão

Toda sessão segue três momentos (detalhes no `EXECUTION-GUIDE.md`, Seção 4):

### Abrir — `RS`

- O Coach lê o tracker e o Git, aponta divergências e propõe **uma** próxima ação.
- Nenhuma escrita acontece durante essa inspeção.

### Executar — uma atividade por vez

Para cada atividade, o Coach apresenta:

**objetivo → motivo → escopo → riscos → ação → evidência esperada**

Você executa ou autoriza, ele analisa a evidência e registra um **checkpoint**.

### Encerrar — `EN`

O Coach consolida:

- o que foi feito;
- o que passou, o que falhou e o que ficou pendente;
- as evidências;
- a **primeira ação da próxima sessão**.

Com a sua autorização, ele atualiza o `PROJECT-TRACKER.md`.

> Para ver um resumo rápido do estado a qualquer momento: `node scripts/project-summary.cjs`

---

## 9. Níveis de autorização (A a D)

| Nível | Tipo de ação | Exemplos | Autorização |
|:---:|---|---|---|
| **A** | Consulta e diagnóstico | Ler arquivos, `git status`, rodar testes | Livre |
| **B** | Alteração local reversível | Criar ou editar código e testes, mostrando o *diff* | Escopo combinado |
| **C** | Impacto relevante | Instalar dependências, mudar configurações centrais | Aprovação prévia |
| **D** | Crítica ou irreversível | `commit`, `push`, `merge`, PR, release, deploy, exclusões | **Aprovação explícita imediatamente antes** |

Regras importantes:

- Uma autorização vale **só** para aquela ação, naquele momento. Ela não se estende a outras.
- Silêncio ou "continua" **não** é aprovação de gate.
- O Coach pode dar parecer técnico ("aprovado tecnicamente"), mas quem aprova é você.

---

## 10. Qualidade: o gate `npm run quality`

Um único comando concentra toda a verificação:

```powershell
npm run quality
```

Ele roda, em sequência:

1. `format:check` — Prettier (formatação)
2. `lint` — ESLint (boas práticas)
3. `typecheck` — TypeScript (`tsc --noEmit`)
4. `test` — Vitest (testes)

Esse mesmo gate roda em três lugares:

| Onde | Quando | Efeito se falhar |
|---|---|---|
| Você / agente | Durante o trabalho | Indica o que corrigir |
| `.husky/pre-commit` | A cada `git commit` | O commit é recusado |
| GitHub Actions (CI) | A cada push e PR na `main` | A execução fica vermelha no GitHub |

Outros comandos úteis:

| Comando | O que faz |
|---|---|
| `npm run test:watch` | Testes em modo observação, enquanto você edita |
| `npm run test:coverage` | Relatório de cobertura em `coverage/` |
| `npm run format` | Corrige a formatação automaticamente |
| `npm run build` | Compila para `dist/` |

### Requisitos rastreáveis

O `QUALITY-ENGINEERING.md` define o padrão:

- cada requisito tem um ID `REQ-<ÁREA>-<NNN>`;
- cada critério de aceitação tem um ID `AC-...` no formato **Dado / Quando / Então**;
- cada critério aponta para o teste que o comprova.

Assim dá para responder, para qualquer funcionalidade: "qual teste prova que isto funciona?".

---

## 11. Segurança e proteção de segredos

- **`.env` nunca entra no modelo nem no Git.** Crie um `.env` no projeto quando precisar; ele já está no `.gitignore`. Para documentar as variáveis, use um `.env.example` sem valores reais.
- **Os agentes não leem o `.env`.** Isso está no `AGENTS.md` e nas regras em `.agents/rules/`.
- **Hooks do Claude Code** (`.claude/settings.json` → `scripts/hook-guard.js`):
  - **bloqueiam** leitura ou cópia do `.env`, comandos catastróficos (`rm -rf /`, `format`, `DROP DATABASE`…) e `--no-verify`;
  - **pedem confirmação** para commit, push, merge, `reset --hard`, exclusões, `npm publish` e criação de PR;
  - **formatam** com Prettier cada arquivo editado.

  Os hooks valem a partir da **primeira sessão** do Claude Code aberta na pasta. Se estiver numa sessão já aberta, revise-os em `/hooks`.
- **Antes de publicar**, confira se nenhum segredo foi parar em código, logs ou documentação.

---

## 12. Referência: comandos BMad e Project Coach

### Agentes (personas)

| Comando | Persona | Especialidade |
|---|---|---|
| `/bmad-agent-analyst` | Mary — Analista | Descoberta, pesquisa, briefing |
| `/bmad-agent-pm` | John — Product Manager | Requisitos, PRD, priorização |
| `/bmad-agent-ux-designer` | Sally — UX | Jornadas, telas, acessibilidade |
| `/bmad-agent-architect` | Winston — Arquiteto | Stack, desenho técnico, decisões |
| `/bmad-agent-dev` | Amelia — Desenvolvedora | Código com testes (red → green → refactor) |

### Fluxos por fase

**Ideação e produto**

| Comando | O que faz |
|---|---|
| `/bmad-brainstorming` | Sessão estruturada de ideação para explorar o problema e as soluções |
| `/bmad-forge-idea` | Transforma uma visão inicial vaga numa proposta de produto |
| `/bmad-product-brief` | Cria o *product brief*: a visão estratégica resumida |
| `/bmad-prfaq` | Método Amazon PR/FAQ: comunicado de imprensa e perguntas frequentes para testar o valor para o cliente |
| `/bmad-advanced-elicitation` | Técnicas avançadas de entrevista para revelar requisitos ocultos |
| `/bmad-deep-recon` | Pesquisa aprofundada (mercado, domínio, concorrência, tecnologia) |

**Requisitos, arquitetura e planejamento**

| Comando | O que faz |
|---|---|
| `/bmad-prd` | *Product Requirements Document* com requisitos funcionais e não funcionais |
| `/bmad-spec` | Especificação com critérios de aceitação verificáveis |
| `/bmad-architecture` | Documento de arquitetura: stack, componentes, fluxo de dados, decisões |
| `/bmad-ux` | Jornadas do usuário, telas e padrões de interface |
| `/bmad-create-epics-and-stories` | Quebra a especificação em épicos e histórias |
| `/bmad-sprint-planning` | Organiza e prioriza as histórias da próxima sprint |

**Construção e qualidade**

| Comando | O que faz |
|---|---|
| `/bmad-build` | Implementa uma história com testes, de forma guiada |
| `/bmad-build-auto` | Variante mais autônoma do build (use com supervisão) |
| `/bmad-correct-course` | Analisa desvios e propõe ajustes quando o plano muda |
| `/bmad-code-review` | Revisão de código: segurança, legibilidade, casos-limite |
| `/bmad-review` | Revisão dos entregáveis contra os critérios de aceitação |
| `/bmad-qa-generate-e2e-tests` | Gera testes ponta a ponta (*end-to-end*) |
| `/bmad-retrospective` | Retrospectiva ao fim do ciclo, para registrar lições aprendidas |

**Documentação, contexto e utilidades**

| Comando | O que faz |
|---|---|
| `/project-coach` | Mentor persistente: sessão, governança e evidências |
| `/bmad-help` | Lista as rotas e os comandos disponíveis. Não sabe qual usar? Comece aqui |
| `/bmad-project-context` | Sincroniza o `AGENTS.md` com o estado real do repositório |
| `/bmad-walkthrough` | Gera guias passo a passo do que foi construído |
| `/bmad-party-mode` | Vários agentes debatendo o mesmo tema |
| `/bmad-customize` | Ajusta personas e parâmetros do BMad |

> Na dúvida, use `/bmad-help` ou o código **BM** no Project Coach. Eles consultam o que está realmente instalado.

---

## 13. Os documentos e quando atualizar cada um

| Documento | Conteúdo | Quando atualizar |
|---|---|---|
| `PROJECT-TRACKER.md` | Estado, checkpoints, decisões, riscos, próxima ação | **Sempre** que um checkpoint fecha ou algo relevante muda |
| `IMPLEMENTATION-PLAN.md` | Etapas, entregáveis, gates | Só quando a estratégia ou a sequência mudar |
| `EXECUTION-GUIDE.md` | Como trabalhar: sessão, evidência, autorização | Quando o processo mudar |
| `PROJECT-COACH-SPECIFICATION-v1.1.md` | Contrato do mentor | Raramente (mudança de governança) |
| `PROJECT-COACH.md` | Resumo operacional do Coach | Junto com o contrato |
| `QUALITY-ENGINEERING.md` | Padrão de requisitos e testes | Quando o padrão de qualidade mudar |
| `AGENTS.md` | Regras globais para a IA | Ao mudar stack, comandos ou convenções (código **PC**) |
| `docs/handbook/01-conexoes-e-fluxo.md` | Quem fala com quem (APIs, banco, serviços) | Etapa 2 e a cada nova integração |
| `docs/handbook/02-configuracoes-e-env.md` | Variáveis de ambiente e infraestrutura | Ao criar ou alterar configurações |
| `docs/handbook/03-guia-de-falhas.md` | Sintoma → causa → onde investigar | A cada integração nova ou bug estrutural |
| `README.md` | Apresentação do projeto | Etapa 6 (e quando o uso mudar) |

Regras de ouro:

- Uma informação mora em **um** documento só. Os outros fazem referência a ele.
- Nunca apague decisões antigas. Registre a nova decisão e o motivo da troca.
- Status válidos: `Pendente`, `Em andamento`, `Bloqueado`, `Concluído`, `Reaberto`.

---

## 14. Solução de problemas

| Sintoma | Causa provável | Solução |
|---|---|---|
| "a execução de scripts foi desabilitada neste sistema" | Política de execução do PowerShell | Rode com `powershell -ExecutionPolicy Bypass -File ...` |
| "Para nao alterar o proprio modelo, use -Destination..." | A pasta ainda se chama `CodeFoundry-Template` | Renomeie a cópia com o nome do projeto (Passo 3) |
| "Este projeto ja foi inicializado" | O script já rodou nessa pasta | Nada a fazer; o projeto está pronto |
| "A pasta de destino ja existe e nao esta vazia" | Já existe uma pasta com esse nome | Escolha outro nome ou remova a pasta antiga |
| `npm run quality` falha em `format:check` | Arquivo fora do padrão Prettier | `npm run format` e rode de novo |
| `npm run quality` falha em `lint` ou `typecheck` | Erro de código ou de tipos | Leia a mensagem: ela indica o arquivo e a linha |
| Commit recusado | O pre-commit rodou o gate e algo falhou | Corrija e tente de novo; **não** use `--no-verify` (o hook bloqueia) |
| `/project-coach` não aparece no OpenCode | OpenCode aberto fora da raiz do projeto | Abra o OpenCode na pasta do projeto |
| O Coach não consegue resolver a configuração do BMad | `uv` não instalado | Instale o `uv`; o Coach também sabe ler os arquivos manualmente |
| O Coach responde em inglês, sem 🧭, sem menu, ou diz que "não tem detalhes do menu" | Modelo pequeno ou gratuito que não executa as ferramentas da skill e obedece à regra de brevidade do agente *Build* | Troque para um modelo com bom suporte a ferramentas (no OpenCode: comando `/models` ou paleta `ctrl+p`) e rode `/project-coach RS` de novo. Modelos "nano" e "mini" costumam falhar nesse fluxo |
| Hooks do Claude Code não pedem confirmação | Sessão aberta antes de os hooks existirem | Abra uma nova sessão ou revise em `/hooks` |
| `npm install` mostra vulnerabilidades | Avisos de dependências de desenvolvimento | Avalie com `npm audit`; atualizar pacotes é Nível C |

---

## 15. Manter o modelo atualizado

- Melhorias que devem valer para **todos os projetos futuros** (novas regras, hooks, versão do BMad, configurações) são feitas na pasta `CodeFoundry-Template`.
- Projetos já criados **não** recebem essas melhorias automaticamente. Se quiser levar uma melhoria a um projeto existente, copie o arquivo e registre a mudança no tracker desse projeto.
- O modelo é versionado no GitHub (`Elfarias/CodeFoundry-Template`). Faça as melhorias num clone dele, valide gerando um projeto de teste com o script e publique com commit e push. Nas outras máquinas, `git pull` traz a versão nova.

---

**Resumo em uma linha:** copie `CodeFoundry-Template` → renomeie com o nome do projeto → rode `init-project.ps1` → `/project-coach` → **RS** → siga a próxima ação do tracker, uma etapa e um gate por vez.
