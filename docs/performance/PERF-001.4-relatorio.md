# PERF-001.4 — Scroll Coordinator

## 1. Identificação

- Projeto: Assados Jack's
- Desenvolvedor: Iury Souza
- Branch: performance-optimization
- Commit de referência: 1e55546
- Data da coleta: 13/12/2026
- Status técnico: APROVADO COM RESSALVAS

## 2. Objetivo

Centralizar as operações relacionadas à rolagem,
reduzindo o custo de renderização e evitando
leituras e escritas intercaladas no DOM.

## 3. Implementação

- Centralização das funções de rolagem.
- Implementação de coordenarScroll().
- Implementação de agendarScroll().
- Separação das leituras e escritas no DOM.
- Agendamento via requestAnimationFrame.
- Controle de agendamentos duplicados.
- Atualizações condicionais de classes.
- Atualização condicional da barra de progresso.
- Preservação das funcionalidades originais.

## 4. Metodologia

Baseline: porta 8082.
Experimental: porta 8081.

Perfis avaliados:

- Desktop: 1440x900.
- Tablet: 768x1024.
- Mobile: 390x844.

Foram realizadas três rodadas por versão
em cada perfil, totalizando 18 traces.

Duração nominal por medição: 14000 ms.

Tempo nominal acumulado: 252 segundos.

A comparação foi realizada pelas medianas,
utilizando 23 métricas por perfil.

As durações foram calculadas sem dupla
contagem de intervalos sobrepostos dentro
de cada métrica consolidada.

## 5. Validações

- Validação sintática: aprovada.
- Validação do build: aprovada.
- Validação HTTP: aprovada.
- Regressão funcional: 57/57.
- Testes unitários: 9/9.
- Validação estrutural dos traces: 18/18.
- Comparações de medianas: 69.
- Aplicabilidade do patch: aprovada.
- Git diff --check: aprovado.

## 6. Resultados das medianas

### Recálculo global de estilos

| Perfil | Baseline (ms) | Experimental (ms) | Variação |
|---|---:|---:|---:|
| Desktop | 440.44 | 342.00 | -22.35% |
| Tablet | 223.09 | 153.01 | -31.41% |
| Mobile | 217.88 | 152.37 | -30.07% |

### Custo consolidado atribuído ao scroll

| Perfil | Baseline (ms) | Experimental (ms) | Variação |
|---|---:|---:|---:|
| Desktop | 325.427 | 63.381 | -80.52% |
| Tablet | 122.872 | 68.926 | -43.90% |
| Mobile | 131.706 | 68.103 | -48.29% |

### Tarefas da Main Thread

| Perfil | Baseline (ms) | Experimental (ms) | Variação |
|---|---:|---:|---:|
| Desktop | 2401.08 | 2282.26 | -4.95% |
| Tablet | 1615.49 | 1595.74 | -1.22% |
| Mobile | 1618.79 | 1608.72 | -0.62% |

## 7. Pontos de atenção

- Aumento do tempo de FireAnimationFrame.
- Redistribuição dos custos de renderização.
- Aumento do custo atribuído ao benchmark.
- Forced Reflow residual nas duas versões.
- Pequenos aumentos no tempo global de layout.

## 8. Investigação do Forced Reflow

A investigação aprofundada foi realizada
na terceira rodada Desktop.

Foram identificadas as seguintes operações:

Baseline:

- toggleWhatsApp().
- getBoundingClientRect().
- script.js, linha 110.

Experimental:

- coordenarScroll().
- window.scrollY.
- script.js, linha 572.

Benchmark:

- rolar().
- window.scrollTo().

O Chrome DevTools confirmou a presença
de Forced Reflow nas duas versões.

Os tempos exibidos para as funções principais
não representam uma comparação direta do
Forced Reflow global.

## 9. Investigação das invalidações

Na terceira rodada Desktop, ambas as versões
registraram 129 eventos InvalidateLayout.

| Origem | Baseline | Experimental |
|---|---:|---:|
| updateCounter | 121 | 121 |
| Sem stack identificada | 8 | 8 |
| Total | 129 | 129 |

A função updateCounter foi associada a
93.80% das invalidações de layout registradas.

A principal instrução identificada na
versão experimental foi:

    counter.innerText = Math.floor(current);

Localização: script.js, linha 304.

## 10. Correlação temporal

Na versão experimental, os 120 eventos de
Layout atribuídos ao Scroll Coordinator
foram precedidos por invalidações
associadas à função updateCounter.

Resultado: 120/120 (100%).

Essa correlação sustenta a hipótese de
interação entre os contadores animados
e as leituras geométricas do coordenador.

A confirmação causal exige uma intervenção
experimental isolada nos contadores.

## 11. Limitações

- Três amostras por versão e perfil.
- Testes realizados em ambiente local.
- Perfis Mobile e Tablet emulados.
- Investigação causal restrita à terceira
  rodada Desktop.
- Existência de eventos sem stack identificada.
- Possível interferência do benchmark.
- Forced Reflow não eliminado.
- Ganhos menores de execução ainda sujeitos
  à variabilidade das medições.
- Ausência de validação com usuários reais.

## 12. Decisão técnica

APROVADO COM RESSALVAS.

A implementação apresentou redução global
do tempo de recálculo de estilos nos três
perfis avaliados.

As funcionalidades originais foram preservadas.

Recomenda-se manter o Scroll Coordinator
na branch performance-optimization.

A aprovação não implica eliminação do
Forced Reflow nem melhoria de todas as
métricas avaliadas.

A integração à produção não faz parte
desta decisão.

## 13. Evidências

- PERF-001.4-resultados.txt
- PERF-001.4-scroll-coordinator.patch
- PERF-001.4-diagnostico-desktop.txt
- PERF-001.4-invalidacoes-desktop.txt
- PERF-001.4-origens-invalidacoes.txt
- PERF-001.4-correlacao-temporal.txt

### Instrumentos

- benchmark-perf-001.4.js
- analisar-perf-001.4.js

### Traces

Diretório: resultados-perf-001.4/

- Desktop: 2026-12-13T10-36-22-918Z
- Tablet: 2026-12-13T10-24-50-786Z
- Mobile: 2026-12-13T10-31-16-213Z

## 14. Próxima intervenção

PERF-001.5 — Animated Counter Optimization.

Objetivos:

- Reduzir escritas redundantes no DOM.
- Avaliar a utilização de textContent.
- Avaliar a estabilidade geométrica.
- Avaliar os callbacks de animação.
- Reduzir as invalidações de layout.
- Reduzir o Forced Reflow residual.
- Preservar o comportamento visual.
- Preservar os ganhos da PERF-001.4.

A próxima intervenção deverá ser isolada
e comparada com o Scroll Coordinator.
