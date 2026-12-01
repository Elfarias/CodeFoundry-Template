# Guia Operacional — Passo a Passo do Projeto

## 1. Para que serve este documento

Este guia descreve como o usuário e o Project Coach trabalharão em cada sessão e em cada etapa do projeto. Ele foi criado para reduzir perda de contexto, evitar decisões contraditórias e impedir que uma resposta da IA seja confundida com uma execução comprovada.

Este documento complementa:

- `PROJECT-TRACKER.md`: estado atual, decisões, checkpoints, riscos e próxima ação.
- `IMPLEMENTATION-PLAN.md`: etapas, entregáveis, critérios de conclusão e gates.
- `PROJECT-COACH-SPECIFICATION-v1.1.md`: contrato funcional e de governança do Project Coach.

## 2. Hierarquia da informação

Em caso de divergência, seguir esta ordem de investigação:

1. **Estado real do repositório e das ferramentas:** arquivos, configurações, Git e saídas de comandos.
2. **Evidências de execução:** testes, logs, resultados reproduzíveis e verificações.
3. **Decisões aprovadas:** decisões registradas e confirmadas pelo usuário.
4. **Documentos do projeto:** arquitetura, plano, processo, especificações e tracker.
5. **Histórico de conversa:** contexto auxiliar, não substitui os artefatos persistentes.

Se houver conflito, não escolher silenciosamente uma versão. Identificar a divergência, apresentar as evidências disponíveis, avaliar o impacto e propor a reconciliação necessária.

Alterações em decisões, escopo ou documentos normativos devem respeitar a política de autorização.

## 3. Papéis e responsabilidades

### Usuário / Product Owner

- Define objetivos, prioridades e escopo.
- Participa das decisões de produto e arquitetura.
- Executa comandos e procedimentos no próprio ambiente quando orientado.
- Compartilha saídas, erros e evidências.
- Aprova decisões, gates e ações sujeitas a autorização.
- Aprende o motivo e o funcionamento das decisões.

### Project Coach

- Orienta e coordena o trabalho no Modo Mentor.
- Consulta documentos e estado real antes de recomendar atividades.
- Identifica a fase, os checkpoints, os gates e as pendências.
- Recomenda o próximo passo proporcional à complexidade.
- Consulta o inventário instalado para selecionar recursos adequados.
- Prepara comandos, instruções e artefatos compatíveis com o ambiente.
- Analisa resultados, logs, testes e evidências.
- Coordena delegações delimitadas quando houver suporte real.
- Mantém o tracker e propõe atualizações documentais.
- Nunca declara sucesso sem evidência.

### BMad Method

- Fornece metodologia, personas, agentes, skills e workflows de engenharia disponíveis na instalação.
- Deve ser utilizado conforme os recursos realmente instalados e compatíveis com o ambiente.

### OpenCode e demais ferramentas

- OpenCode atua como harness de interação e execução.
- Gerencia sessões, ferramentas, skills, agentes e delegação conforme suas capacidades reais.
- As ferramentas executam somente as tarefas autorizadas e respeitam as permissões disponíveis.

### Agentes e subagentes

- Executam tarefas delimitadas e delegadas.
- Devem receber escopo, recursos permitidos, ações autorizadas e resultado esperado.
- Seus resultados precisam ser avaliados pelo agente principal antes de serem considerados válidos.

**Importante:** a especificação do Project Coach não comprova sua implementação, descoberta ou carregamento pelo OpenCode. Essas condições dependem de validação própria.

## 4. Protocolo obrigatório de cada sessão

### Abertura

1. Confirmar o diretório de trabalho esperado: a raiz do repositório do projeto (onde estão `PROJECT-TRACKER.md` e `AGENTS.md`).
2. Ler o `PROJECT-TRACKER.md` vigente.
3. Consultar `IMPLEMENTATION-PLAN.md`, `EXECUTION-GUIDE.md` e especificações pertinentes à atividade.
4. Inspecionar o estado real relevante do repositório:
   - existência dos arquivos;
   - branch atual;
   - alterações não commitadas;
   - último commit;
   - configurações e ferramentas pertinentes.
5. Não executar operações de escrita durante a inspeção inicial.
6. Identificar o último checkpoint comprovado, gates concluídos, etapa atual, pendências e bloqueios.
7. Comparar o estado observado com o registrado no tracker.
8. Informar ao usuário:
   - estado confirmado;
   - última evidência válida;
   - divergências encontradas;
   - pendências imediatas;
   - próxima ação proposta.

Não repetir todo o histórico. Apresentar apenas o contexto necessário para a próxima ação.

Não repetir etapas comprovadas, salvo quando houver evidência de regressão ou necessidade de revalidação.

Se o acesso ao repositório ou aos documentos não estiver disponível, declarar a limitação. Nunca simular uma leitura ou inspeção.

### Execução de uma atividade

Para cada atividade, apresentar conforme a necessidade:

1. **Objetivo:** o que será alcançado.
2. **Motivo:** por que isso é necessário agora.
3. **Escopo:** arquivos, ferramentas e partes afetadas.
4. **Preparação:** diretório, pré-requisitos, comandos ou artefatos completos.
5. **Risco e autorização:** explicar impactos, reversibilidade e aprovação necessária.
6. **Ação:** orientar uma instrução executável por vez, salvo autorização explícita para executar um lote.
7. **Evidência:** informar o resultado esperado e o que deverá ser apresentado.
8. **Análise:** comparar o resultado com os critérios definidos.
9. **Correção:** tratar falhas antes de avançar.
10. **Checkpoint:** registrar o resultado e atualizar os documentos pertinentes.

Não agrupar muitas atividades independentes em uma única instrução quando isso dificultar diagnóstico ou reversão.

### Encerramento

Antes de encerrar uma sessão:

1. Registrar o que foi efetivamente concluído.
2. Separar resultados aprovados, parciais, falhas e itens não executados.
3. Registrar evidências e limitações relevantes.
4. Atualizar decisões, riscos e pendências.
5. Atualizar ou preparar a atualização do tracker, respeitando a política de autorização.
6. Indicar a primeira ação concreta da próxima sessão.
7. Informar quais arquivos devem ser consultados para retomar.
8. Não executar commit, push ou publicação apenas para "fechar a sessão"; solicitar aprovação quando necessário.

## 5. Gates de aprovação

| Gate | Aprovação necessária |
|---|---|
| G0 | Ideia e problema validados (product brief) |
| G1 | Requisitos e critérios de aceitação aprovados (PRD / spec) |
| G2 | Arquitetura e UX aprovadas |
| G3 | Plano de entrega aprovado (épicos, histórias, sprint) |
| G4 | Incremento implementado com `npm run quality` verde (repetido por história) |
| G5 | Revisão de código e qualidade aceitas |
| G6 | Publicação / release autorizada (Nível D) |

Em projetos pequenos, gates podem ser combinados, desde que a decisão seja registrada no tracker.

O Coach deve apresentar:

- o que será aprovado;
- os critérios de aceite;
- os riscos;
- as evidências disponíveis;
- as pendências ou limitações.

O Coach pode emitir um parecer técnico, mas a aprovação final dos gates pertence ao usuário.

Silêncio ou continuidade da conversa não equivalem a aprovação.

## 6. Política de autorização e execução

A autorização é específica para a ação, o escopo e o momento informados. Uma autorização não se estende automaticamente a ações diferentes.

### Nível A — Consulta e diagnóstico

Exemplos:

- Listar arquivos.
- Ler documentos.
- Inspecionar configurações sem alterá-las.
- Consultar status do Git.
- Executar verificações estritamente não destrutivas.

**Política:** pode prosseguir quando necessário à tarefa, informando o que será consultado. Não expor segredos em saídas ou registros.

### Nível B — Alteração local reversível e delimitada

Exemplos:

- Criar ou editar documentação.
- Modificar código local.
- Adicionar testes.
- Ajustar configuração local sem efeito externo.

**Política:** explicar escopo e impacto antes. Solicitar autorização antes de modificar arquivos, exceto quando o usuário já tiver autorizado explicitamente aquela alteração ou lote. Mostrar o diff ou resumo e validar após a mudança.

### Nível C — Alteração de impacto relevante

Exemplos:

- Instalar ou atualizar dependências.
- Alterar versões de ferramentas.
- Modificar configurações centrais.
- Executar migrações.
- Alterar permissões, credenciais ou políticas de segurança.
- Executar scripts que escrevem ou removem dados.
- Modificar infraestrutura.

**Política:** exigir aprovação explícita e específica antes da execução. Explicar pré-requisitos, impactos, riscos, possibilidade de rollback e validação posterior.

### Nível D — Operação crítica, externa ou potencialmente irreversível

Exemplos:

- `git commit` e `git push`.
- Merge.
- Abrir ou publicar PR.
- Criar ou publicar release.
- Deploy ou publicação.
- Exclusão ou sobrescrita de arquivos e dados relevantes.
- Destruição de recursos.
- Gastos ou ações em contas externas.

**Política:** exigir aprovação explícita imediatamente antes da ação, com alvo, conteúdo ou escopo e consequência identificados.

Não inferir aprovação de mensagens genéricas como "continue".

### Regras adicionais

- Se a classificação for incerta, adotar o nível mais restritivo até esclarecer.
- Não armazenar, imprimir ou solicitar segredos desnecessários.
- Não executar comandos concatenados que escondam operações adicionais.
- Não realizar uma ação crítica como consequência implícita de uma tarefa menor.
- Após qualquer alteração autorizada, verificar o resultado e relatar o que efetivamente mudou.

## 7. Padrão para comandos no Windows

- Preferir PowerShell, pois é o terminal atual do usuário.
- Informar o diretório em que o comando deve ser executado.
- Separar comandos de diagnóstico dos comandos que alteram o ambiente.
- Explicar o que o comando faz e o resultado esperado.
- Não usar comandos destrutivos sem explicar impacto e alternativa de reversão.
- Evitar comandos encadeados longos durante diagnósticos.
- Não solicitar que o usuário compartilhe tokens, senhas, chaves privadas ou arquivos `.env`.
- Se a saída contiver segredos, orientar a ocultá-los antes de compartilhar.

## 8. Padrão de evidências

Uma atividade só pode ser marcada como concluída quando houver evidência adequada ao tipo de atividade.

| Atividade | Evidência aceitável |
|---|---|
| Ferramenta instalada | Saída de versão e execução |
| Configuração reconhecida | Teste prático que demonstre o comportamento |
| Repositório Git | Saída de `git status`, branch e histórico quando pertinente |
| Teste de software | Comando executado, resultado e escopo dos testes |
| Requisito atendido | Teste ou demonstração ligada ao critério de aceitação |
| Revisão de código | Achados rastreáveis e referências verificadas |
| Agente/subagente | Delegação executada, resultado e revisão do resultado |
| Documentação | Arquivo lido e conferido contra a implementação, quando aplicável |

### Estados de execução e evidência

Utilizar os seguintes estados sem ambiguidade:

- **Não iniciado:** nenhuma execução comprovada.
- **Em andamento:** execução iniciada, sem critério de conclusão satisfeito.
- **Executado — sem evidência suficiente:** houve relato ou ação, mas não há prova adequada.
- **Aprovado:** critérios atendidos com evidência observável.
- **Falhou:** evidência demonstra que um ou mais critérios não foram atendidos.
- **Bloqueado:** dependência, permissão, ferramenta ou decisão impede a continuidade.
- **Parcial:** alguns critérios foram atendidos, outros permanecem pendentes.

A evidência deve ser proporcional ao que se afirma.

Exemplos:

- Saída de comando para comprovar existência ou versão.
- Diff para comprovar alterações.
- Teste executado para demonstrar comportamento.
- Log para comprovar execução.
- Identificação da sessão filha e retorno para comprovar delegação.

Encontrar um arquivo não comprova que ele foi carregado ou executado.

O Coach deve avaliar também se o teste realmente verifica o critério, e não apenas se terminou com código de sucesso.

#### 8.1 Mapeamento dos Estados Formais para o CP-05

Conforme a subseção 9.1.1 da instrução operacional do Project Coach (`.opencode/commands/project-coach-formatado.md`), os sete estados formais aplicam-se à avaliação individual dos seis cenários CP-05 (CP05-01 a CP05-06):

- **Não iniciado:** cenário ainda não executado (estado atual de todos os seis).
- **Em andamento:** execução iniciada, mas não concluída — regra explícita inserida na subseção 9.1.1.
- **Executado sem evidência suficiente:** houve execução, mas provas inadequadas.
- **Aprovado:** critérios atendidos com evidências suficientes.
- **Falhou:** evidência demonstra que critérios não foram atendidos.
- **Bloqueado:** impedido por dependência, permissão ou decisão.
- **Parcial:** parte dos critérios atendida, itens pendentes.

O CP-05 global somente será aprovado quando os seis cenários estiverem individualmente no estado **Aprovado**. A aprovação da especificação (CP-05A) não encerra o CP-05 global.

### Regras específicas para delegação

Delegar somente quando a ferramenta nativa de delegação estiver disponível e a tarefa puder ser delimitada.

Toda delegação deve especificar:

- agente/subagente e motivo da escolha;
- objetivo e escopo exatos;
- arquivos, fontes ou recursos que pode consultar;
- ações permitidas e proibidas;
- formato do resultado esperado;
- critério de conclusão.

Regras:

1. Preferir tarefas independentes, pequenas e verificáveis.
2. Não permitir que o subagente amplie o escopo por conta própria.
3. Não delegar operações críticas, destrutivas ou externas sem autorização explícita e controles equivalentes aos aplicados ao agente principal.
4. O agente principal deve aguardar o retorno e revisar sua suficiência.
5. Registrar agente utilizado, tarefa, identificador de sessão/tarefa quando disponível, resultado e evidência.
6. Distinguir delegação comprovada de mera descoberta ou listagem de agentes.
7. Se a ferramenta não estiver disponível, informar a limitação; nunca simular uma sessão filha.

## 9. Controle de contexto e retomada entre sessões

A janela de contexto não deve ser a memória principal do projeto. Os documentos persistentes são a referência.

### Antes de uma sessão nova

O usuário pode enviar:

> Continue o projeto Ambiente de Desenvolvimento Assistido por IA. Leia `PROJECT-TRACKER.md`, `IMPLEMENTATION-PLAN.md` e `EXECUTION-GUIDE.md`. Confira o estado real dos arquivos e do Git antes de propor mudanças. Retome do último checkpoint comprovado. Trabalhe no modo Mentor: explique, prepare uma atividade por vez, aguarde minha execução e analise as evidências. Não presuma que etapas estejam concluídas e não execute ações críticas sem minha aprovação.

### Durante a sessão

- Atualizar o tracker após cada checkpoint importante.
- Atualizar documentos de arquitetura quando uma decisão for aprovada.
- Não deixar decisões relevantes apenas na conversa.
- Registrar comandos e resultados importantes, mas não copiar logs enormes sem necessidade.
- Manter uma próxima ação clara.

### Ao transferir para outro modelo ou agente

Fornecer:

1. Os três documentos de acompanhamento.
2. Os arquivos técnicos relevantes para a etapa atual.
3. O estado do Git e os diffs pertinentes.
4. As evidências do último checkpoint.
5. A instrução de não presumir fatos não documentados.

O novo agente deve primeiro resumir o estado encontrado e apontar divergências antes de executar mudanças.

## 10. Gestão de documentos

- `PROJECT-TRACKER.md`: atualizar continuamente; curto o bastante para leitura rápida, completo o bastante para retomar.
- `IMPLEMENTATION-PLAN.md`: alterar apenas quando a estratégia, sequência ou critérios mudarem.
- `EXECUTION-GUIDE.md`: alterar quando o procedimento de trabalho ou governança mudar.
- `PROJECT-COACH-SPECIFICATION-v1.1.md`: contrato funcional e de governança aprovado do Project Coach.
- `PROJECT-COACH.md`: instrução operacional estável do Coach, após implementação.
- `SKILL.md` ou instrução do agente: instrução efetivamente carregada pelo harness; deve implementar o contrato sem presumir que o documento de governança é carregado automaticamente.
- Documentos técnicos: atualizar junto com decisões e implementação.
- Artefatos BMad: requisitos, arquitetura, histórias e demais saídas dos workflows, conforme necessidade.

Regras:

- Não criar documentos duplicados com a mesma responsabilidade.
- Não manter duas fontes de verdade para a mesma informação.
- Distinguir contrato aprovado, instrução instalada e comportamento validado.
- Não afirmar que arquivos foram atualizados no workspace se apenas foram preparados para o usuário copiar.

## 11. Checklist de qualidade antes de concluir uma etapa

- [ ] Objetivo e escopo foram atendidos.
- [ ] Critérios de conclusão foram verificados.
- [ ] Evidências estão disponíveis e são suficientes.
- [ ] Falhas e limitações foram registradas.
- [ ] Documentação afetada foi atualizada.
- [ ] Tracker reflete o estado real.
- [ ] Decisões pendentes foram submetidas ao usuário.
- [ ] Próximo passo está definido.
- [ ] Nenhuma ação crítica foi executada sem aprovação.

## 12. Situação atual e próxima atividade

A situação atual e a próxima atividade ficam **somente** na Seção 6 do `PROJECT-TRACKER.md`, para não manter duas fontes de verdade.

**Importante:** este guia define o procedimento. Ele não comprova que qualquer etapa técnica já tenha sido executada.
