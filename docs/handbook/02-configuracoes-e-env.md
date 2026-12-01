# 02. Configurações, Infraestrutura e Variáveis de Ambiente

> **Responsável:** Winston (`bmad-agent-architect`) & Amelia (`bmad-agent-dev`)  
> **Última atualização:** YYYY-MM-DD

## 1. Variáveis de Ambiente Críticas (`.env`)

| Variável | Obrigatória? | Exemplo / Formato | Onde é usada | Impacto se estiver ausente/errada |
| :--- | :---: | :--- | :--- | :--- |
| `NODE_ENV` | Sim | `development` | `src/config/env.ts` | Comportamento de logs e cache |
| `API_KEY` | Sim | `sk-...` | `src/services/ai.ts` | Erro 401 (Unauthorized) nas chamadas |

## 2. Arquivos de Infraestrutura e Orquestração

* **`package.json`**: Scripts de execução (`dev`, `build`, `test`) e dependências principais.
* **`docker-compose.yml`** *(se aplicável)*: Serviços locais, volumes e mapeamento de portas.
* **Configuração MCP**: Onde estão declarados os servidores externos acoplados ao agente.