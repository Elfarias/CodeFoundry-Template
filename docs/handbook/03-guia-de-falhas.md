# 03. Guia Prático de Troubleshooting (Caderno de Suporte)

> **Responsável:** Amelia (`bmad-agent-dev`)  
> **Regra:** Atualizado a cada nova integração ou correção de bug estrutural.

## Matriz de Diagnóstico Rápido

| Sintoma / Erro | Causa Raiz Provável | Onde Investigar (Arquivo) | Checklist de Correção |
| :--- | :--- | :--- | :--- |
| **Connection Refused (ECONNREFUSED)** | Serviço dependente offline ou porta incorreta | `docs/handbook/01-conexoes-e-fluxo.md` | 1. Validar se o serviço/container está rodando.<br>2. Conferir porta no `.env`. |
| **Erro 401 / 403 (Auth)** | Token expirado ou variável não carregada | `src/config/env.ts` | 1. Verificar chave no `.env`.<br>2. Reiniciar o servidor após editar `.env`. |
| **Timeout na Integração / MCP** | Servidor externo não responde ou trava | Arquivo do client específico | 1. Testar endpoint isoladamente.<br>2. Verificar logs de rede/firewall. |