---
description: "Padrões para escrita de testes unitários com Vitest"
globs: ["src/**/*.test.ts"]
alwaysApply: false
---

# Testing Standards

- Todo novo utilitário ou funcionalidade em `src/` deve possuir testes unitários equivalentes em `src/*.test.ts`.
- Cubra cenários de sucesso e casos limite (*edge cases*, como valores vazios ou nulos).