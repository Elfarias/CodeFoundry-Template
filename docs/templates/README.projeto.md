# {{PROJECT_NAME}}

{{PROJECT_DESCRIPTION}}

> Projeto criado a partir do modelo **CodeFoundry**: BMad Method + Project Coach + gate de qualidade automático.

## Começando

```powershell
npm install
npm run quality
```

## Como trabalhar neste projeto

1. Abra a pasta no VS Code e inicie o OpenCode (ou o Claude Code).
2. Rode `/project-coach` e escolha **RS** para retomar a sessão a partir do `PROJECT-TRACKER.md`.
3. Siga a **Próxima ação** (Seção 6 do tracker) e as etapas do `IMPLEMENTATION-PLAN.md`.
4. Ao encerrar, use **EN** no Coach para registrar evidências e a próxima ação.

Guia completo: [user_guide.md](user_guide.md).

## Scripts

| Comando | O que faz |
|---|---|
| `npm run quality` | format:check + lint + typecheck + test (também roda no pre-commit e no CI) |
| `npm run test:watch` | testes em modo observação |
| `npm run test:coverage` | cobertura de testes |
| `npm run format` | formata o código com Prettier |
| `npm run build` | compila para `dist/` |

## Licença

MIT — veja [LICENSE.md](LICENSE.md).
