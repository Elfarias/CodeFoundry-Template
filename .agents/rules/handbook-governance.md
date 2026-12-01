---
description: Diretrizes de governança e atualização obrigatória do Handbook Operacional de conexões, configurações e troubleshooting.
alwaysApply: true
---

# Governança do Handbook Operacional (`docs/handbook/`)

Todo trabalho de arquitetura e implementação neste projeto deve manter a documentação viva de suporte atualizada em `docs/handbook/`.

## Responsabilidades por Papel

1. **Arquitetura (`bmad-agent-architect` / Winston):**
   - Ao propor ou alterar integrações, APIs, bancos de dados, servidores MCP ou infraestrutura, atualize obrigatoriamente `docs/handbook/01-conexoes-e-fluxo.md` e `docs/handbook/02-configuracoes-e-env.md` após a aprovação do desenho técnico.

2. **Desenvolvimento (`bmad-agent-dev` / Amelia):**
   - Nenhuma história ou tarefa que envolva conexões externas, novas rotas ou variáveis de ambiente está concluída (*Definition of Done*) sem atualizar `docs/handbook/03-guia-de-falhas.md` com o mapeamento exato dos arquivos responsáveis e possíveis erros.

3. **Revisão (`bmad-review`):**
   - Durante revisões de código ou PRs que alterem arquivos de configuração (`.env.example`, `docker-compose`, clients de API/MCP), sinalize como gap de verificação caso `docs/handbook/` não tenha sido atualizado proporcionalmente.