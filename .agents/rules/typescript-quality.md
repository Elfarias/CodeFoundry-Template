---
description: "Diretrizes estritas de tipagem e qualidade para o código-fonte TypeScript"
globs: ["src/**/*.ts"]
alwaysApply: false
---

# TypeScript Quality Rules

- Proibido o uso do tipo `any` sem justificativa documentada.
- Todas as funções públicas devem possuir tipagem explícita de parâmetros e retorno.
- O pipeline de qualidade (`npm run quality`) deve ser executado e validado antes de finalizar tarefas de código.