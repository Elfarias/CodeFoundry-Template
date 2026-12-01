# Engenharia de Qualidade — {{PROJECT_NAME}}

> **Versão:** 1.0.0  
> **Data:** 2026-11-11  
> **Status:** Ativo — padrão de qualidade herdado do modelo CodeFoundry

---

## 1. Propósito

Definir os mecanismos de qualidade obrigatórios para validar qualquer mudança neste projeto, garantindo evidências verificáveis, rastreabilidade e revisão independente antes de gates de aprovação.

---

## 2. Estrutura de IDs de Requisito

- Formato: `REQ-<área>-<sequencial>` (ex: `REQ-QUAL-001`, `REQ-ARCH-001`)
- Áreas sugeridas: QUAL, ARCH, DEV, TEST, DOC, SEC, OPS

---

## 3. Template de Critério de Aceitação

Cada critério deve ser **observável e testável**:
```
AC-<REQ-ID>-<sequencial>: [Descrição clara do comportamento esperado]
  - Dado: [contexto/pré-condição]
  - Quando: [ação/gatilho]
  - Então: [resultado observável]
  - Evidência: [como comprovar: comando, log, teste, screenshot]
```

---

## 4. Matriz de Rastreabilidade (formato leve)

| Requisito | Critério(s) | Tarefa(s) | Implementação | Teste(s) | Evidência | Status |
|-----------|-------------|-----------|---------------|----------|-----------|--------|

---

## 5. Processo Proporcional por Tamanho/Risco

| Nível | Característica | Mínimo necessário |
|-------|----------------|-------------------|
| Pequena | Baixo impacto, isolada, reversível | Spec curta + verificação objetiva |
| Média | >1 componente ou dependência limitada | Spec + critérios + tarefas + testes pertinentes |
| Grande | Vários componentes, integrações, decisões arquiteturais | Requisitos + arquitetura + decomposição + rastreabilidade + testes + revisão |
| Crítica | Segurança, dados, disponibilidade, custo relevante, efeito externo | Processo completo + análise risco/rollback + validação reforçada + revisão independente |

---

## 6. Stack Definida

- **Linguagem:** TypeScript
- **Runtime:** Node.js v24.21.0
- **Gerenciador de pacotes:** npm v12.2.0
- **Framework principal:** Node.js nativo (CLI/API simples) — sem framework pesado
- **Decisão:** Opção A — TypeScript/Node.js (MT 2026-11-11)

---

## 7. Suite de Qualidade — Ferramentas e Comandos Padronizados

### 7.1 Lint — ESLint (flat config) + Prettier

```bash
# Comando padronizado
npm run lint
# Executa: eslint . --ext .ts
```

**Configuração (`eslint.config.js`):**
```js
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import prettierPlugin from "eslint-plugin-prettier";

export default tseslint.config(
  { ignores: ["node_modules/", "dist/", "coverage/", "*.config.js", "*.config.ts"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: { prettier: prettierPlugin },
    rules: {
      "prettier/prettier": "error",
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
  {
    files: ["**/*.test.ts", "**/*.spec.ts", "**/test/**/*.ts"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": "off",
    },
  }
);
```

### 7.2 Typecheck — TypeScript Compiler

```bash
# Comando padronizado
npm run typecheck
# Executa: tsc --noEmit
```

**Configuração (`tsconfig.json`):**
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "lib": ["ES2022"],
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### 7.3 Testes — Vitest

```bash
# Comandos padronizados
npm run test
# Executa: vitest run

npm run test:watch
# Executa: vitest

npm run test:coverage
# Executa: vitest run --coverage
```

**Configuração (`vitest.config.ts`):**
```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["**/*.test.ts", "**/*.spec.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      exclude: ["node_modules/", "dist/", "coverage/", "**/*.config.*", "**/*.d.ts"],
    },
  },
});
```

### 7.4 Formatação — Prettier

```bash
npm run format
# Executa: prettier --write .

npm run format:check
# Executa: prettier --check .
```

**Configuração (`.prettierrc`):**
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "bracketSpacing": true,
  "arrowParens": "avoid",
  "endOfLine": "lf"
}
```

**Ignorados (`.prettierignore`):**
```
node_modules/
dist/
coverage/
*.config.js
*.config.ts
_bmad/
.agents/skills/
.opencode/commands/
*.md
*.yaml
*.yml
package-lock.json
.vscode/
.idea/
```

### 7.5 Scripts Consolidados (`package.json`)

```json
{
  "name": "codefoundry-poc",
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "lint": "eslint . --ext .ts",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "quality": "npm run lint && npm run typecheck && npm run test",
    "build": "tsc"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@types/node": "^26.6.6",
    "@vitest/coverage-v8": "^5.1.0",
    "eslint": "^10.14.0",
    "eslint-plugin-prettier": "^5.5.7",
    "globals": "^17.14.0",
    "prettier": "^3.9.10",
    "typescript": "^6.0.3",
    "typescript-eslint": "^8.72.2",
    "vitest": "^5.1.0"
  }
}
```

### 7.6 Ordem de Execução (Gate de Qualidade)

```bash
# Pipeline local antes de commit/PR
npm run quality
# Executa: lint → typecheck → test (sequencial, para no primeiro erro)
```

---

## 8. Revisão Independente (The Judge / BMad)

### 8.1 Processo Evidence-First

1. Executar `npm run lint`, `npm run typecheck`, `npm run test` antes da revisão
2. Revisão baseada **apenas** em evidências verificáveis (diff, logs, testes)
3. Exigir fontes oficiais atuais para APIs, versões, vulnerabilidades
4. Classificar severidade: **Crítica** / **Alta** / **Média** / **Baixa** / **Info**
5. Emitir veredicto conservador: **Aprovar** / **Aprovar com ressalvas** / **Reprovar**
6. Verificar correções e regressões introduzidas

### 8.2 Skills BMad Disponíveis

- `bmad-code-review` — Revisão de código multi-reviewer paralela
- `bmad-review` — Lenses: adversarial, edge-cases, verification-gaps, structure, prose
- `bmad-qa-generate-e2e-tests` — Geração de testes E2E/API para features implementadas

---

## 9. Guardrails e Autorização

| Nível | Exemplos | Política |
|-------|----------|----------|
| **A** | Leitura, diagnóstico, `git status` | Prosseguir informando |
| **B** | Editar docs, código local, testes | Autorização prévia, mostrar diff |
| **C** | `npm install`, config central, migrações | Aprovação explícita + rollback planejado |
| **D** | `git commit`, `push`, `merge`, PR, deploy, delete | **Aprovação explícita imediatamente antes** |

> **Regra:** Silêncio ≠ aprovação. Classificação incerta → nível mais restritivo.

---

## 10. Estados de Execução (Obrigatórios)

| Estado | Definição |
|--------|-----------|
| `Não iniciado` | Nenhuma execução comprovada |
| `Em andamento` | Iniciado, sem critério de conclusão satisfeito |
| `Executado — sem evidência suficiente` | Ação relatada, prova inadequada |
| `Aprovado` | Critérios atendidos com evidência observável |
| `Falhou` | Evidência demonstra critérios não atendidos |
| `Bloqueado` | Dependência, permissão, ferramenta ou decisão impede |
| `Parcial` | Alguns critérios atendidos, outros pendentes |

**Nunca** declarar sucesso sem evidência. Encontrar arquivo ≠ carregado/executado.

---

## 11. Cobertura de Testes

- **Mínimo:** 70% statements / branches / functions / lines (projeto)
- **Meta:** 85%+ para código novo
- **Exceções:** Arquivos de config, types, mocks — documentar no `vitest.config.ts`

---

## 12. Limitações Conhecidas

- R-001 a R-006 — consultar `PROJECT-TRACKER.md` Seção 8
- Skills OpenCode não mantêm estado entre invocações `@skills/...` (R-006)

---

## 13. Referências Cruzadas

- `IMPLEMENTATION-PLAN.md` — Etapas 4 e 5 (implementação e qualidade)
- `EXECUTION-GUIDE.md` — Seções 5, 6, 8 (Gates, Autorização, Evidências)
- `PROJECT-COACH-SPECIFICATION-v1.1.md` — Seções 9, 10, 11 (Processo, Evidências, Gates)
- `PROJECT-TRACKER.md` — Checkpoints e evidências registradas

---

## 14. Checklist de Qualidade (Antes de Concluir Etapa)

- [ ] `npm run quality` passa (lint + typecheck + test)
- [ ] Critérios de aceitação definidos e testáveis
- [ ] Rastreabilidade: REQ → AC → Tarefa → Implementação → Teste → Evidência
- [ ] Revisão independente executada e registrada
- [ ] Guardrails respeitados (autorização por nível)
- [ ] Estados formais usados corretamente
- [ ] `PROJECT-TRACKER.md` atualizado com checkpoint
- [ ] Próxima ação concreta definida

---

*Documento vivo — atualizar quando processo, ferramentas ou critérios mudarem.*