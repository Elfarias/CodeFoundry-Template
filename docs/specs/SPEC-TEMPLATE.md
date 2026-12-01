# Especificação — REQ-XXX-001: <Título>

> **Versão:** 0.1.0
> **Data:** AAAA-MM-DD
> **Status:** Em elaboração | Aprovada | Implementada
> **Objetivo:** <uma frase>

Copie este arquivo para `docs/specs/REQ-XXX-001.md` e preencha. Padrão de IDs e critérios: `QUALITY-ENGINEERING.md`.

---

## 1. Requisitos

| ID | Descrição | Prioridade |
|----|-----------|------------|
| **REQ-XXX-001** | <o que o sistema deve fazer> | Must Have |

## 2. Critérios de Aceitação

| ID | Critério (Gherkin) | Evidência |
|----|--------------------|-----------|
| **AC-XXX-001-1** | **Dado** <contexto><br>**Quando** <ação><br>**Então** <resultado esperado> | `npm run test` |
| **AC-XXX-001-2** | **Dado** que o código passa por lint e typecheck<br>**Quando** executo `npm run quality`<br>**Então** todos os checks passam | `npm run quality` |

## 3. Matriz de Rastreabilidade

| Requisito | Critério(s) | Tarefa(s) | Implementação | Teste(s) | Evidência | Status |
|-----------|-------------|-----------|---------------|----------|-----------|--------|
| REQ-XXX-001 | AC-XXX-001-1 e 2 | TASK-001 | `src/...` | `src/....test.ts` | `npm run quality` | Pendente |

## 4. Tasks de Implementação

| Task ID | Descrição | Critério(s) | Arquivo(s) | Estimativa |
|---------|-----------|-------------|------------|------------|
| **TASK-001** | <tarefa> | AC-XXX-001-1 | `src/...` | — |

## 5. Critérios de Conclusão

- [ ] Todas as tasks concluídas
- [ ] Testes cobrindo cenários de sucesso e casos limite
- [ ] `npm run quality` verde
- [ ] Tracker atualizado
