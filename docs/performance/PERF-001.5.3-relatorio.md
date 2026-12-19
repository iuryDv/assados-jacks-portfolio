# PERF-001.5.3 — Agendador Unificado

## 1. Identificação

- Projeto: Assados Jack's
- Branch: `performance-optimization`
- Baseline: `f750cf5`
- Data da campanha: 15/12/2026
- Arquivo modificado: `js/script.js`
- Intervenção: unificação do agendamento do Scroll Coordinator e dos contadores animados.
- Decisão técnica: aprovado com ressalvas para integração à branch de otimização.

## 2. Problema investigado

As intervenções anteriores reduziram os custos associados à rolagem e as escritas redundantes dos contadores animados. Entretanto, persistiam recálculos de layout durante a execução de JavaScript. A hipótese investigada foi que a execução independente dos callbacks dos contadores e do Scroll Coordinator favorecia a alternância entre escritas no DOM e leituras geométricas.

A PERF-001.5.1 foi preservada no baseline. A substituição de `innerText` por `textContent` investigada na PERF-001.5.2 não foi aprovada como otimização e foi revertida antes desta campanha.

## 3. Hipótese

Centralizar o agendamento dos dois subsistemas e executar as operações do Scroll Coordinator antes das atualizações dos contadores deve reduzir os layouts executados durante callbacks JavaScript, sem alterar o comportamento funcional do site. A intervenção não pressupõe a eliminação das invalidações de layout nem dos recálculos necessários à renderização.

## 4. Implementação

- Introdução de `agendarFrameUnificado()` e `executarFrameUnificado()`.
- Utilização de um identificador compartilhado de `requestAnimationFrame` para impedir agendamentos duplicados pelo mecanismo unificado.
- Registro das demandas de rolagem por meio de `scrollPendente`.
- Registro dos callbacks pendentes dos contadores em um `Set`.
- Execução de `coordenarScroll()` antes dos callbacks de atualização dos contadores quando ambos estão pendentes no mesmo frame.
- Preservação das leituras e escritas organizadas no Scroll Coordinator e da atualização condicional dos valores dos contadores aprovada na PERF-001.5.1.
- Alteração isolada de `js/script.js`: 41 inserções e 13 exclusões.

## 5. Metodologia experimental

| Perfil | Resolução | Baseline | Experimental |
| --- | --- | ---: | ---: |
| Desktop | 1440 × 900 | 3 rodadas | 3 rodadas |
| Tablet | 768 × 1024 | 3 rodadas | 3 rodadas |
| Mobile | 390 × 844 | 3 rodadas | 3 rodadas |

- Benchmark automatizado com Node.js e Puppeteer.
- Baseline servido na porta 8082, a partir da worktree `assados-baseline-perf-001.5.2`, fixada em `f750cf5`.
- Versão experimental servida na porta 8081.
- Duração nominal de cada medição: 14 segundos; 252 segundos nominais acumulados.
- Intervalo delimitado por `PERF-001.5.3-start` e `PERF-001.5.3-end`.
- Análise dos eventos da Main Thread e cálculo de durações consolidadas sem dupla contagem de intervalos sobrepostos dentro de cada métrica aplicável.
- Comparação descritiva das medianas de três rodadas por versão e perfil: 32 métricas por perfil, 96 comparações.
- Classificação de origem pelo primeiro frame da stack, preservando as categorias originais do analisador. Os nomes genéricos do novo agendador não foram automaticamente classificados como scroll ou contador.
- Diagnóstico complementar dos eventos `Layout` dentro e fora de intervalos de execução JavaScript e identificação das stacks dos eventos residuais.

## 6. Validações realizadas

| Verificação | Resultado |
| --- | --- |
| Aplicabilidade do patch | Aprovada |
| `git diff --check` | Aprovado |
| Sintaxe JavaScript | Aprovada |
| Build e isolamento da alteração | Aprovados |
| Identidade entre código-fonte e JavaScript distribuído | Aprovada |
| Identidade do arquivo `_headers` entre versões | Aprovada |
| Validação HTTP | Aprovada conforme registro de execução |
| Regressão funcional comparativa | 42/42 |
| Testes unitários do analisador | 9/9 |
| Testes de atribuição | 5/5 |
| Testes adicionais de classificação do agendador | 7/7 |
| Traces estruturalmente validados | 18/18 |
| Comparação de medianas | Aprovada pelo analisador |
| Diagnóstico residual | Concluído, código de saída 0 |

## 7. Resultados comparativos

Valores abaixo são medianas das três rodadas por versão. A variação é calculada em relação ao baseline.

### 7.1. Métricas globais

| Métrica | Desktop B → E | Variação | Tablet B → E | Variação | Mobile B → E | Variação |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Layout (quantidade) | 127 → 127 | 0,00% | 149 → 148 | -0,67% | 148 → 149 | +0,68% |
| Layout (ms) | 46,78 → 44,91 | -4,00% | 60,28 → 56,88 | -5,64% | 59,58 → 56,44 | -5,27% |
| Estilos (ms) | 387,79 → 376,83 | -2,83% | 163,24 → 152,20 | -6,76% | 156,89 → 157,42 | +0,34% |
| Paint (ms) | 500,42 → 525,42 | +5,00% | 109,88 → 106,51 | -3,07% | 115,64 → 117,82 | +1,89% |
| Funções (ms) | 715,14 → 644,57 | -9,87% | 590,73 → 491,74 | -16,76% | 554,21 → 499,94 | -9,79% |
| Tarefas da Main Thread (ms) | 2352,31 → 2362,48 | +0,43% | 1647,81 → 1564,77 | -5,04% | 1605,98 → 1593,70 | -0,76% |
| Eventos (ms) | 138,93 → 131,30 | -5,49% | 141,75 → 131,06 | -7,54% | 132,78 → 131,38 | -1,05% |
| Timers (quantidade) | 211 → 230 | +9,00% | 223 → 233 | +4,48% | 205 → 204 | -0,49% |
| Timers (ms) | 22,18 → 21,25 | -4,19% | 22,43 → 24,01 | +7,04% | 23,09 → 23,08 | -0,04% |
| Callbacks de animação (ms) | 643,07 → 578,66 | -10,02% | 536,47 → 431,89 | -19,49% | 507,05 → 443,90 | -12,45% |

### 7.2. Atribuição direta e invalidações

| Métrica | Desktop B → E | Tablet B → E | Mobile B → E |
| --- | ---: | ---: | ---: |
| Layouts atribuídos ao scroll | 120 → 0 | 134 → 0 | 133 → 0 |
| Recálculos de estilos atribuídos ao scroll | 120 → 0 | 134 → 0 | 133 → 0 |
| Custo consolidado atribuído ao scroll (ms) | 58,554 → 0 | 63,302 → 0 | 61,946 → 0 |
| Agendamentos de estilo totais | 1732 → 1612 | 1322 → 1188 | 1340 → 1205 |
| Agendamentos de estilo atribuídos ao contador | 121 → 0 | 135 → 0 | 134 → 0 |
| Invalidações de layout totais | 129 → 129 | 151 → 150 | 150 → 151 |
| Invalidações de layout atribuídas ao contador | 121 → 121 | 135 → 134 | 134 → 135 |
| Custo atribuído ao benchmark (ms) | 282,411 → 283,999 | 98,593 → 93,549 | 94,089 → 97,261 |
| Custo atribuído ao AOS (ms) | 14,382 → 14,445 | 7,539 → 6,886 | 5,732 → 6,316 |
| Custo sem stack identificada (ms) | 72,711 → 123,586 | 53,553 → 109,061 | 53,374 → 109,945 |

O custo sem stack identificada aumentou 69,97% em Desktop, 103,65% em Tablet e 105,99% em Mobile. A atribuição direta nula ao scroll não equivale à eliminação do custo global de renderização. Os agendamentos de estilo atribuídos ao contador também não equivalem à quantidade de escritas no DOM; suas invalidações continuaram ocorrendo.

## 8. Diagnóstico dos layouts dentro e fora do JavaScript

O diagnóstico complementar apresentou as seguintes contagens por rodada, no formato dentro/fora de intervalos de execução JavaScript:

| Perfil | Baseline R1 | Baseline R2 | Baseline R3 | Experimental R1 | Experimental R2 | Experimental R3 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Desktop | 125/2 | 125/2 | 125/2 | 4/123 | 4/123 | 4/123 |
| Tablet | 147/2 | 147/2 | 146/2 | 12/137 | 12/136 | 12/136 |
| Mobile | 146/2 | 146/2 | 147/2 | 12/137 | 12/136 | 12/137 |

| Perfil | Mediana dentro do JS (B → E) | Redução |
| --- | ---: | ---: |
| Desktop | 125 → 4 | 96,80% |
| Tablet | 147 → 12 | 91,84% |
| Mobile | 146 → 12 | 91,78% |

Esses resultados são consistentes nas três rodadas e sustentam a hipótese de que o agendamento unificado reduz a ocorrência de layouts dentro dos callbacks JavaScript. A classificação temporal é um indicador diagnóstico, não uma equivalência automática à métrica oficial de Forced Reflow do DevTools. A quantidade global de layouts permaneceu praticamente estável.

## 9. Origem dos eventos residuais

Contagens e durações acumuladas conforme a saída do diagnóstico residual nas três rodadas experimentais de cada perfil:

| Perfil | Benchmark: eventos | Benchmark: ms | AOS: eventos | AOS: ms | Total de eventos |
| --- | ---: | ---: | ---: | ---: | ---: |
| Desktop | 9 | 2,843 | 3 | 1,641 | 12 |
| Tablet | 30 | 10,722 | 6 | 1,916 | 36 |
| Mobile | 31 | 10,688 | 5 | 1,813 | 36 |
| Total | 70 | 24,253 | 14 | 5,370 | 84 |

As stacks diretas dos 84 eventos residuais identificados apontaram para:

- `rolar()`, função de automação do benchmark (URL `pptr:...`): 70 eventos (83,33%).
- Função minificada `o`, da biblioteca AOS 2.3.4: 14 eventos (16,67%).
- Nenhum dos eventos residuais foi atribuído diretamente a `js/script.js` pelo diagnóstico.

As durações desta seção são acumuladas nas rodadas, não medianas, e referem-se apenas ao subconjunto residual. Não são diretamente comparáveis aos custos consolidados de atribuição da seção 7. A ausência de stack direta do código próprio não exclui sua participação indireta nas invalidações que antecederam os layouts.

## 10. Ressalvas e limites

- O tempo global de layout caiu nos três perfis, mas o volume de layouts e invalidações permaneceu próximo ao baseline.
- Houve redistribuição relevante do processamento para eventos sem stack identificada.
- Desktop apresentou aumento de 5,00% no tempo de Paint e de 0,43% no tempo de tarefas da Main Thread. Mobile apresentou aumentos de 0,34% em estilos e 1,89% em Paint; Tablet apresentou aumento de 7,04% no tempo de timers.
- Os resultados são descritivos, obtidos com três rodadas por versão e perfil. Não demonstram significância estatística nem ganho equivalente em dispositivos físicos ou usuários reais.
- O benchmark de rolagem programática também participa dos eventos observados; não representa integralmente a interação humana.
- A comparação do arquivo `_headers` verifica a preservação da configuração, não substitui auditoria de segurança em produção.
- Não foram obtidas novas pontuações de Lighthouse, PageSpeed Insights ou Core Web Vitals de campo nesta campanha.

## 11. Decisão técnica

**Aprovado com ressalvas.**

Manter o agendador unificado, diante da preservação funcional, da redução consistente dos layouts dentro da execução JavaScript e da diminuição do tempo global de layout, das funções e dos callbacks de animação nos três perfis. A aprovação não implica melhora de todas as métricas globais.

Encerrar a investigação ativa do Forced Reflow neste ciclo, sem iniciar a PERF-001.5.4. Preservar a biblioteca AOS e o benchmark. Não declarar a eliminação integral do Forced Reflow. Reabrir a investigação caso haja regressão relevante, novas evidências em uso real ou problemas de fluidez observáveis.

## 12. Rastreabilidade

Artefatos locais de referência no diretório `~/assados-benchmark`:

- `PERF-001.5.3-agendador.patch`
- `PERF-001.5.3-script-baseline.txt`
- `PERF-001.5.3-eventos-baseline.json`
- `benchmark-perf-001.5.3.js`
- `analisar-perf-001.5.3.js`
- `PERF-001.5.3-resultados.txt`
- Diretório `resultados-perf-001.5.3/` com os 18 traces da campanha.

Pastas da campanha:

- Desktop: `2026-12-15T19-09-41-199Z`
- Tablet: `2026-12-15T19-12-26-546Z`
- Mobile: `2026-12-15T19-15-03-850Z`

Fontes dos resultados: saída do analisador `PERF-001.5.3-resultados.txt`, registros de validação funcional e capturas de terminal dos diagnósticos complementares de 15/12/2026. Preservar os registros brutos e os resultados anteriores fora do build distribuído.

## 13. Próximos passos de encerramento

- Incorporar este relatório em `docs/performance/`.
- Atualizar `README.md` e `docs/SECURITY-AUDIT.md` com os resultados e limites da intervenção.
- Revisar as alterações e a integridade dos artefatos antes do commit.
- Realizar commit e push na branch `performance-optimization`, sem integrar automaticamente à branch de produção.
