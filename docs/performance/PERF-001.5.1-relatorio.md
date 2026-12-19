# PERF-001.5.1 — Otimização dos contadores animados

## 1. Identificação

- Projeto: Assados Jack's
- Branch: performance-optimization
- Baseline: e112ee5
- Data: 13/12/2026
- Arquivo modificado: js/script.js
- Função investigada: updateCounter
- Decisão: aprovado com ressalvas

## 2. Problema identificado

A função updateCounter realizava escritas no DOM
durante os callbacks de requestAnimationFrame,
inclusive quando o valor inteiro exibido permanecia
inalterado.

Essas operações representavam uma possível fonte
de invalidações redundantes de layout e estilo.

## 3. Hipótese experimental

Evitar escritas quando o valor exibido permanece
inalterado pode reduzir invalidações de renderização
sem modificar o comportamento visual dos contadores.

## 4. Intervenção implementada

- Armazenamento do último valor exibido.
- Conversão explícita do valor intermediário em string.
- Comparação entre o valor atual e o anterior.
- Escrita condicional no DOM.
- Preservação do requestAnimationFrame.
- Preservação do incremento original.
- Preservação da formatação final dos contadores.
- Manutenção do innerText nesta etapa.

Nenhuma alteração de CSS ou HTML foi introduzida.

## 5. Metodologia experimental

- Benchmark automatizado com Node.js e Puppeteer.
- Comparação entre baseline e versão experimental.
- Baseline HTTP: porta 8082.
- Versão experimental HTTP: porta 8081.
- Desktop: 1440x900.
- Tablet: 768x1024.
- Mobile: 390x844.
- Três rodadas por versão e perfil.
- Janela nominal de medição: 14000 ms.
- Total de traces: 18.
- Total de métricas comparadas por perfil: 32.
- Comparação descritiva das medianas.

## 6. Validações

| Verificação | Resultado |
| --- | --- |
| Sintaxe JavaScript | Aprovada |
| Integridade do build | Aprovada |
| Arquivo de configuração de segurança | Preservado |
| Isolamento experimental | Aprovado |
| Regressão funcional | 42/42 |
| Testes unitários do analisador | 9/9 |
| Testes de atribuição | 5/5 |
| Validação estrutural dos traces | 18/18 |
| Integridade do patch | Aprovada |

## 7. Resultados experimentais

### 7.1 Invalidações de layout atribuídas ao contador

| Perfil | Baseline | Experimental | Variação |
| --- | ---: | ---: | ---: |
| Desktop | 121 | 121 | 0,00% |
| Tablet | 148 | 135 | -8,78% |
| Mobile | 148 | 134 | -9,46% |

### 7.2 Quantidade global de eventos de layout

| Perfil | Baseline | Experimental | Variação |
| --- | ---: | ---: | ---: |
| Desktop | 128 | 127 | -0,78% |
| Tablet | 161 | 149 | -7,45% |
| Mobile | 162 | 148 | -8,64% |

### 7.3 Tempo global de layout

| Perfil | Baseline (ms) | Experimental (ms) | Variação |
| --- | ---: | ---: | ---: |
| Desktop | 50,27 | 46,85 | -6,80% |
| Tablet | 64,90 | 58,14 | -10,42% |
| Mobile | 65,48 | 58,24 | -11,06% |

### 7.4 Demais indicadores

| Indicador | Desktop | Tablet | Mobile |
| --- | ---: | ---: | ---: |
| Recálculo de estilos | +0,82% | -1,60% | -1,97% |
| Painting | +2,08% | -3,90% | -3,51% |
| Funções JavaScript | -0,25% | -2,70% | -3,38% |
| Tarefas da Main Thread | -0,07% | -0,49% | -2,64% |
| Callbacks de animação | -0,01% | -4,14% | -4,40% |
| Renderização atribuída ao scroll | -6,08% | -10,70% | -10,70% |

## 8. Interpretação técnica

A intervenção apresentou redução consistente das
invalidações atribuídas ao contador em Tablet e Mobile.

A mediana do tempo global de layout diminuiu nos
três perfis avaliados.

No Desktop, não houve redução da mediana das
invalidações atribuídas ao contador.

As métricas de renderização diretamente atribuídas
ao updateCounter permaneceram zeradas nas duas versões.

Isso não demonstra ausência de custo indireto.

A função pode invalidar o layout, cujo recálculo
posteriormente ocorre em outro contexto de execução.

## 9. Limitações

- Três rodadas por versão e perfil.
- Ausência de comprovação de significância estatística.
- Variabilidade natural entre execuções.
- Pequenos aumentos em algumas métricas.
- Contagens de invalidações não equivalem
  necessariamente à quantidade de escritas no DOM.
- Ausência de comprovação da eliminação do Forced Reflow.
- Resultados restritos ao ambiente experimental utilizado.

## 10. Decisão técnica

Status: APROVADO COM RESSALVAS.

A intervenção será incorporada ao projeto considerando:

- Preservação funcional.
- Baixa complexidade da alteração.
- Redução consistente de invalidações em Tablet e Mobile.
- Redução observada do tempo global de layout.
- Ausência de aumento nas medianas do tempo global
  de tarefas da Main Thread.

A eliminação do Forced Reflow permanece como
objetivo de investigação das próximas etapas.

## 11. Evidências preservadas

- benchmark-perf-001.5.1.js
- analisar-perf-001.5.1-v2.js
- PERF-001.5.1-resultados.txt
- PERF-001.5.1-contador.patch

Diretórios de coleta:

- Desktop: 2026-12-13T18-46-44-250Z
- Tablet: 2026-12-13T18-51-54-526Z
- Mobile: 2026-12-13T18-57-59-571Z

## 12. Próxima intervenção

PERF-001.5.2 — Substituição controlada do innerText
por textContent nos contadores animados.

A alteração deverá ser avaliada isoladamente,
utilizando como baseline o commit de encerramento
da PERF-001.5.1.
