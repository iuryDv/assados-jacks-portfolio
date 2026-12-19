# PUB-003 — Auditoria de desempenho em produção

## 1. Identificação

- Projeto: Assados Jack's
- Natureza: projeto demonstrativo de portfólio
- Data da auditoria: 19/12/2026
- Ambiente: produção
- Plataforma: Cloudflare Pages
- URL: https://assados-jacks.pages.dev/
- Repositório: https://github.com/iuryDv/assados-jacks-portfolio
- Commit avaliado: 6dbeb35
- Deployment: 9f4806a5
- Ferramenta: Google PageSpeed Insights
- Lighthouse: 13.8.0, conforme registro da primeira rodada

## 2. Objetivo

Validar o desempenho da versão pública após a regularização
dos recursos visuais, a separação dos repositórios e a
publicação manual em produção.

## 3. Metodologia

- Três rodadas de avaliação Mobile.
- Três rodadas de avaliação Desktop.
- Mesmo endereço de produção nas seis avaliações.
- Nenhuma alteração de código entre as rodadas.
- Consolidação dos indicadores por mediana.
- Resultados de laboratório, sem dados de campo disponíveis.

## 4. Resultados Mobile

| Indicador | R1 | R2 | R3 | Mediana |
|---|---:|---:|---:|---:|
| Desempenho | 99 | 99 | 99 | 99 |
| Acessibilidade | 100 | 100 | 100 | 100 |
| Práticas recomendadas | 100 | 100 | 100 | 100 |
| SEO | 69 | 69 | 69 | 69 |
| Navegação agêntica | 2/4 | 2/4 | 2/4 | 2/4 |
| FCP | 1,5 s | 1,5 s | 1,5 s | 1,5 s |
| LCP | 1,5 s | 1,5 s | 1,5 s | 1,5 s |
| TBT | 0 ms | 0 ms | 0 ms | 0 ms |
| CLS | 0,020 | 0,020 | 0,018 | 0,020 |
| Speed Index | 2,7 s | 2,3 s | 2,6 s | 2,6 s |

## 5. Resultados Desktop

| Indicador | R1 | R2 | R3 | Mediana |
|---|---:|---:|---:|---:|
| Desempenho | 99 | 100 | 100 | 100 |
| Acessibilidade | 100 | 100 | 100 | 100 |
| Práticas recomendadas | 100 | 100 | 100 | 100 |
| SEO | 69 | 69 | 69 | 69 |
| Navegação agêntica | 2/4 | 2/4 | 2/4 | 2/4 |
| FCP | 0,4 s | 0,4 s | 0,4 s | 0,4 s |
| LCP | 0,4 s | 0,4 s | 0,4 s | 0,4 s |
| TBT | 0 ms | 0 ms | 0 ms | 0 ms |
| CLS | 0,049 | 0,039 | 0,046 | 0,046 |
| Speed Index | 1,1 s | 0,9 s | 1,0 s | 1,0 s |

## 6. Política de indexação

A pontuação de SEO foi penalizada pela diretiva:

    <meta name="robots" content="noindex, follow" />

A não indexação é intencional, considerando a natureza
fictícia e demonstrativa do estabelecimento.

O acesso direto ao website permanece disponível.
A diretiva noindex não constitui controle de acesso.

## 7. Navegação agêntica

Resultado: 2/4 em ambos os perfis.

Auditorias reprovadas:

- Resposta HTML recebida na verificação de llms.txt.
- Manifesto ARD identificado como inválido.

Esses itens permanecem registrados como oportunidades
de melhoria futura.

## 8. Oportunidades de desempenho

- Redução de recursos que bloqueiam a renderização.
- Revisão da política de cache.
- Otimização adicional da entrega de imagens.
- Minificação de CSS e JavaScript.
- Revisão das animações não compostas.

As economias indicadas pelo Lighthouse são estimativas.
Nenhuma otimização adicional foi aplicada neste ciclo.

## 9. Validações da publicação

| Validação | Resultado |
|---|---:|
| Integridade em homologação | 34/34 |
| Cabeçalhos configurados em homologação | 5/5 |
| Rotas internas e arquivos excluídos testados | 14/14 |
| Regressão funcional | 39/39 |
| Integridade em produção | 34/34 |
| Cabeçalhos configurados em produção | 5/5 |
| Rotas históricas amostradas protegidas por Access | 6/6 |

A distribuição possui 35 arquivos, incluindo _headers.
Os outros 34 arquivos foram comparados em produção
com os respectivos arquivos locais.

As verificações de proteção das implantações históricas
abrangem apenas as rotas efetivamente testadas.
Os testes não representam uma auditoria exaustiva de segurança.

## 10. Conclusão

A versão pública apresentou desempenho consistente,
com medianas de 99/100 em Mobile e 100/100 em Desktop.

As 30 medições individuais das cinco métricas de
desempenho permaneceram na faixa verde do Lighthouse.

A acessibilidade e as práticas recomendadas obtiveram
100/100 em todas as rodadas.

A regressão funcional foi aprovada com 39/39 verificações.

Os resultados históricos foram preservados separadamente
e não devem ser confundidos com esta avaliação.

Status: APROVADO no escopo das verificações realizadas.

## 11. Evidências visuais

### Mobile

| Rodada | Evidências |
|---|---|
| 1 | [Pontuações](evidencias-pub-003/mobile-r1-pontuacoes.webp) · [Métricas](evidencias-pub-003/mobile-r1-metricas.webp) |
| 2 | [Pontuações e métricas](evidencias-pub-003/mobile-r2.webp) |
| 3 | [Pontuações e métricas](evidencias-pub-003/mobile-r3.webp) |

### Desktop

| Rodada | Evidências |
|---|---|
| 1 | [Pontuações](evidencias-pub-003/desktop-r1-pontuacoes.webp) · [Métricas](evidencias-pub-003/desktop-r1-metricas.webp) |
| 2 | [Pontuações e métricas](evidencias-pub-003/desktop-r2.webp) |
| 3 | [Pontuações e métricas](evidencias-pub-003/desktop-r3.webp) |

### Diagnósticos complementares

- [Restrição de indexação — SEO](evidencias-pub-003/diagnostico-seo.webp)
- [Navegação agêntica — Mobile](evidencias-pub-003/diagnostico-agentico-mobile.webp)
- [Navegação agêntica — Desktop](evidencias-pub-003/diagnostico-agentico-desktop.png)
