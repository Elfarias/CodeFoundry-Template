# 01. Mapa de Conexões e Fluxo de Dados

> **Responsável:** Winston (`bmad-agent-architect`)  
> **Última atualização:** YYYY-MM-DD

## 1. Topologia Visual (Quem fala com quem)

```mermaid
graph LR
    Client[Cliente / Interface] -->|HTTP/REST :3000| API[Backend / Core]
    API -->|TCP :5432| DB[(Banco de Dados)]
    API -->|Stdio/SSE| MCP[Servidores MCP]