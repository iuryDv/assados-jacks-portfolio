# PERF-001.6 — Validação final de desempenho

## 1. Identificação

- Projeto: Assados Jack's
- Branch: performance-optimization
- Commit de referência: 6a6f905
- Data: 15/12/2026
- Decisão: encerramento da investigação de Forced Reflow
  nas condições avaliadas.

## 2. Objetivo

Validar o comportamento da aplicação durante
a navegação manual, sem interferência do
mecanismo automatizado de rolagem do Puppeteer.

## 3. Metodologia

- Chrome DevTools — Performance.
- Navegação em janela anônima.
- Rolagem manual descendente e ascendente.
- Sem limitação de CPU ou rede.
- Uma gravação por perfil.
- Desktop: 1440x900.
- Tablet: 768x1024.
- Mobile: 390x844.

## 4. Resultados observados

| Métrica | Desktop | Tablet | Mobile |
|---|---:|---:|---:|
| Gravação (ms) | 14340 | 14444 | 14484 |
| Rendering (ms) | 431 | 395 | 391 |
| System (ms) | 270 | 246 | 245 |
| Painting (ms) | 200 | 221 | 224 |
| Scripting (ms) | 174 | 213 | 223 |
| CLS | 0 | 0 | 0 |
| Insights aprovados | 17 | 17 | 17 |
| Alerta Forced Reflow | Ausente | Ausente | Ausente |

## 5. Resultados da campanha PERF-001.5.3

Redução das medianas de eventos de layout
durante a execução de JavaScript:

| Perfil | Baseline | Otimizado | Redução |
|---|---:|---:|---:|
| Desktop | 125 | 4 | 96,80% |
| Tablet | 147 | 12 | 91,84% |
| Mobile | 146 | 12 | 91,78% |

- Regressão funcional: 42/42.
- Testes do analisador: 21/21.
- Traces automatizados validados: 18/18.

## 6. Diagnóstico residual

Nos nove traces automatizados da versão
otimizada, foram identificados 84 eventos
residuais de layout durante JavaScript.

- Benchmark: 70 eventos (83,33%).
- Biblioteca AOS: 14 eventos (16,67%).
- Código próprio: nenhuma atribuição direta.

A ausência de atribuição direta não exclui
a participação indireta da aplicação.

## 7. Limitações

- Testes realizados em ambiente local.
- Perfis responsivos emulados.
- Uma gravação manual por perfil.
- LCP e INP não registrados.
- A ausência de alerta não comprova a
  eliminação absoluta de Forced Reflow.
- Os percentuais de redução de eventos não
  representam ganhos equivalentes de velocidade.
- Resultados manuais transcritos das capturas
  do Chrome DevTools.

## 8. Melhorias futuras

O Chrome DevTools identificou oportunidade
de otimização na entrega de imagens, com
economia estimada entre 1,5 e 1,7 MB.

Essa oportunidade permanece registrada
para avaliação futura.

## 9. Segurança e integridade

Nenhuma alteração no código da aplicação
ou nas políticas de segurança foi realizada
durante a campanha PERF-001.6.

A integração à produção permanece
condicionada à validação final de segurança.

## 10. Evidências preservadas

- PERF-001.6-desktop-manual.json.gz
- PERF-001.6-tablet-manual.json.gz
- PERF-001.6-mobile-manual.json.gz

Os traces devem permanecer no ambiente
de benchmark, fora do build distribuído.

## 11. Parecer técnico definitivo

A investigação de Forced Reflow está
encerrada nas condições avaliadas.

As evidências sustentam a manutenção
das otimizações implementadas.

Não foram observados alertas de Forced
Reflow nas três gravações manuais.

Não se justifica uma nova intervenção
nesta campanha com as evidências disponíveis.

## 12. Próximos passos

- Consolidar a documentação.
- Realizar commit e push de encerramento.
- Validar a segurança pré-produção.
- Integrar as alterações aprovadas.
- Validar o ambiente após o deploy.
