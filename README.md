
# 🔥 Assados Jack's | Premium Steak House

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)

![Performance Mobile](https://img.shields.io/badge/Performance_Mobile-99%2F100-16a34a?style=flat-square)
![Performance Desktop](https://img.shields.io/badge/Performance_Desktop-100%2F100-16a34a?style=flat-square)
![Accessibility](https://img.shields.io/badge/Accessibility-100%2F100-16a34a?style=flat-square)
![Best Practices](https://img.shields.io/badge/Best_Practices-100%2F100-16a34a?style=flat-square)
![SEO](https://img.shields.io/badge/SEO-69%2F100-ca8a04?style=flat-square)

*PageSpeed Insights — 19/12/2026. Mediana de três rodadas por perfil.*

Projeto conceitual de um website institucional para uma steak house, desenvolvido com foco em experiência do usuário, identidade visual premium, acessibilidade, responsividade e engenharia de desempenho web.

O projeto reúne uma interface cinematográfica, funcionalidades interativas e estratégias de otimização orientadas por métricas.

- **39/39 verificações funcionais aprovadas.**
- **34/34 arquivos verificados em produção, sem divergências.**
- [Relatório técnico e evidências da auditoria](docs/performance/PUB-003-relatorio-producao.md).

> Este repositório representa a versão pública e independente de um projeto fictício de portfólio.
> Os resultados atuais foram obtidos em produção em 19/12/2026.
> Os resultados históricos estão documentados separadamente, e as referências a commits do ciclo histórico pertencem ao repositório privado original.
> A pontuação de SEO reflete a restrição intencional de indexação.

---

## 🌐 Demonstração

Acesse a versão publicada:

[**Assados Jack's — Website**](https://assados-jacks.pages.dev/)

---

## 📖 Sobre o projeto

O Assados Jack's é um projeto Front-End desenvolvido para demonstrar a aplicação prática de tecnologias web na construção de uma experiência digital moderna, interativa e responsiva.

Sua identidade visual combina elementos cinematográficos, tonalidades escuras e detalhes em vermelho e dourado, proporcionando uma apresentação sofisticada voltada ao segmento gastronômico.

Além da construção da interface, o desenvolvimento envolveu investigação de gargalos de desempenho, análise de dependências, otimização de recursos, testes de regressão e implantação contínua.

---

## 🎯 Objetivos

- Construir uma experiência digital premium.
- Desenvolver uma interface responsiva e acessível.
- Aplicar boas práticas de organização de código.
- Implementar funcionalidades interativas com JavaScript.
- Reduzir dependências externas desnecessárias.
- Otimizar o caminho crítico de renderização.
- Trabalhar com métricas de desempenho web.
- Aplicar versionamento e implantação automatizada.
- Consolidar conhecimentos de engenharia de software.

---

## 🚀 Funcionalidades

- Interface responsiva para desktop, tablet e mobile.
- Hero com vídeo cinematográfico otimizado.
- Imagem de poster para carregamento inicial do Hero.
- Loader personalizado.
- Cardápio interativo.
- Calculadora de churrasco.
- Formulário demonstrativo de reservas.
- Integração com WhatsApp.
- Galeria de imagens interativa.
- Seção demonstrativa de avaliações.
- Contadores animados.
- Animações durante a navegação.
- Menu mobile.
- Barra de progresso de leitura.
- Indicador de rolagem exclusivo para desktop.
- Botão flutuante do WhatsApp.
- Botão de retorno ao topo exclusivo no rodapé.
- Painel ilustrativo de localização.
- Manifesto web e ícones personalizados.

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Aplicação |
| --- | --- |
| HTML5 | Estrutura semântica e conteúdo |
| CSS3 | Estilização, responsividade e animações |
| JavaScript | Interatividade e regras funcionais |
| SVG | Ícones vetoriais incorporados ao HTML |
| WebP | Otimização de imagens |
| Google Fonts | Identidade tipográfica |
| AOS | Animações durante a rolagem |
| IntersectionObserver API | Monitoramento de visibilidade de elementos |
| Git | Controle de versões |
| GitHub | Gerenciamento do repositório |
| Cloudflare Pages | Hospedagem e implantação contínua |
| Chrome DevTools | Diagnóstico e análise de desempenho |
| PageSpeed Insights | Auditorias de qualidade web |

O projeto utiliza tecnologias web nativas, sem depender de frameworks Front-End para sua estrutura principal.

---

## 🏗️ Arquitetura Front-End

A arquitetura foi organizada com separação de responsabilidades entre estrutura, apresentação e comportamento.

### HTML

- Estrutura semântica.
- Organização por seções.
- Metadados para mecanismos de busca.
- Atributos de acessibilidade.
- Incorporação de ícones SVG.

### CSS

- Variáveis para centralização da identidade visual.
- Estilização dos componentes.
- Media queries em arquivo dedicado.
- Animações e transições.
- Adaptação para diferentes resoluções.
- Respeito à preferência por movimento reduzido em componentes específicos.

### JavaScript

- Controle das funcionalidades interativas.
- Manipulação do DOM.
- Eventos de navegação.
- Calculadora de churrasco.
- Tratamento do formulário de reservas.
- Controle de visibilidade de elementos.
- Integração com WhatsApp.

---

## ⚡ Web Performance — Estudo de caso

Durante o desenvolvimento, foram identificadas oportunidades de melhoria relacionadas ao carregamento de recursos, às dependências externas, à estabilidade visual e ao tempo de renderização.

O processo de otimização foi conduzido por meio de medições, investigação de hipóteses, alterações incrementais e testes funcionais.

### Principais desafios identificados

- Elevado volume de transferência de recursos.
- Vídeo de fundo com impacto no carregamento.
- Imagens com oportunidades de compressão.
- Dependências externas de ícones.
- Importação redundante de fontes.
- Recursos bloqueadores de renderização.
- Atrasos na apresentação do conteúdo principal.
- Deslocamentos de layout durante o carregamento.

### Estratégias implementadas

#### Otimização de imagens

- Conversão de imagens selecionadas para WebP.
- Redução do peso dos arquivos.
- Carregamento sob demanda com lazy loading.
- Decodificação assíncrona.
- Definição de dimensões explícitas em imagens selecionadas.
- Priorização adequada dos recursos visuais.

#### Otimização do Hero

- Compressão do vídeo de fundo.
- Utilização de poster otimizado em WebP.
- Preload da imagem de poster.
- Priorização do recurso visual principal.
- Otimização do comportamento do loader.

#### Redução de dependências externas

- Remoção da biblioteca Font Awesome.
- Migração dos ícones para SVG inline.
- Eliminação da importação duplicada de fontes.
- Redução de requisições externas relacionadas aos ícones.

#### Otimização de JavaScript

- Utilização do atributo defer.
- Inicialização controlada das animações.
- Utilização da IntersectionObserver API.
- Controle de visibilidade dos botões flutuantes.
- Preservação das funcionalidades durante as refatorações.

#### Acessibilidade e estabilidade visual

- Adequação de contraste.
- Otimização das áreas clicáveis.
- Atributos aria-label.
- Utilização de texto alternativo em imagens.
- Indicadores de foco para navegação por teclado.
- Redução de deslocamentos inesperados de layout.
- Adaptação para diferentes tamanhos de tela.

### Otimização da arquitetura de rolagem — PERF-001.4

Com o objetivo de reduzir o custo de processamento durante a rolagem, foi implementado um Scroll Coordinator responsável por centralizar as operações do Header, do botão flutuante de WhatsApp e da barra de progresso.

#### Estratégias aplicadas

- Centralização dos eventos de rolagem.
- Agendamento via `requestAnimationFrame`.
- Separação entre leituras geométricas e escritas no DOM.
- Controle de agendamentos duplicados.
- Atualizações condicionais de classes CSS.
- Preservação das funcionalidades originais.

#### Metodologia experimental

- Benchmark automatizado com Node.js e Puppeteer.
- Análise de traces do Chrome DevTools.
- Comparação entre baseline e versão experimental.
- Três rodadas por versão em Desktop, Tablet e Mobile.
- 18 traces coletados e validados.
- 23 métricas analisadas por perfil.
- Comparação das medianas de desempenho.

#### Resultados observados

| Indicador | Desktop | Tablet | Mobile |
| --- | ---: | ---: | ---: |
| Tempo global de recálculo de estilos | -22,35% | -31,41% | -30,07% |
| Custo de renderização atribuído ao scroll | -80,52% | -43,90% | -48,29% |
| Tempo de tarefas da Main Thread | -4,95% | -1,22% | -0,62% |

#### Validações realizadas

- 57/57 verificações de regressão funcional.
- 9/9 testes unitários do analisador.
- 18/18 traces estruturalmente validados.
- 69 comparações de medianas.

**Decisão técnica:** aprovado com ressalvas para integração à branch de otimização.

Os resultados correspondem a medições locais realizadas em 13 de dezembro de 2026, utilizando o commit `1e55546` como baseline. Não representam novas pontuações do PageSpeed Insights nem medições de usuários reais.

O Forced Reflow residual permanece em investigação, com evidências que apontam para a interação entre os contadores animados e as leituras geométricas do Scroll Coordinator.

**Documentação técnica:** [PERF-001.4 — Scroll Coordinator](docs/performance/PERF-001.4-relatorio.md)

---

### Otimização dos contadores animados — PERF-001.5.1

Redução de escritas redundantes no DOM durante
a execução dos contadores animados.

- Preservação da animação original.
- Regressão funcional aprovada: 42/42.
- Traces validados: 18/18.
- Redução de invalidações em Tablet e Mobile.
- Redução observada do tempo global de layout.
- Aprovação técnica com ressalvas.

O Forced Reflow residual permanece em investigação.

[Relatório técnico completo](docs/performance/PERF-001.5.1-relatorio.md)

### Agendador Unificado — PERF-001.5.3

Unificação do agendamento do Scroll Coordinator e dos contadores animados por meio de requestAnimationFrame.

A estratégia prioriza as leituras geométricas do coordenador antes das atualizações dos contadores no mesmo callback.

#### Resultados observados

| Indicador | Desktop | Tablet | Mobile |
|---|---:|---:|---:|
| Layouts durante a execução de JavaScript | -96,80% | -91,84% | -91,78% |
| Tempo global de layout | -4,00% | -5,64% | -5,27% |
| Tempo de execução de funções | -9,87% | -16,76% | -9,79% |
| Tempo de callbacks de animação | -10,02% | -19,49% | -12,45% |

#### Validações realizadas

- 42/42 verificações funcionais comparativas.
- 21/21 testes do analisador e de atribuição.
- 18/18 traces coletados e validados.
- 32 indicadores comparados por perfil.
- Cabeçalhos de segurança preservados.

**Decisão técnica:** aprovado com ressalvas.

Os recálculos de layout atribuídos diretamente ao Scroll Coordinator foram eliminados nas amostras avaliadas. Persistiram eventos residuais associados ao AOS e ao mecanismo de rolagem do benchmark.

Parte do processamento de layout foi redistribuída para fora da execução de JavaScript. Os resultados não representam a eliminação integral do Forced Reflow.

[Relatório técnico completo](docs/performance/PERF-001.5.3-relatorio.md)

### Validação final de desempenho — PERF-001.6

A investigação de Forced Reflow foi encerrada após a validação manual da aplicação nos três perfis responsivos.

| Perfil | Alerta Forced Reflow | CLS | Scripting |
|---|---|---:|---:|
| Desktop | Ausente | 0 | 174 ms |
| Tablet | Ausente | 0 | 213 ms |
| Mobile | Ausente | 0 | 223 ms |

As otimizações da campanha PERF-001.5.3 reduziram as medianas de eventos de layout durante JavaScript em:

- Desktop: 96,80%.
- Tablet: 91,84%.
- Mobile: 91,78%.

A ausência de alertas nas gravações manuais não comprova a eliminação absoluta de Forced Reflow.

Os resultados sustentam o encerramento da investigação nas condições avaliadas.

[Relatório técnico completo](docs/performance/PERF-001.6-relatorio.md)

### Encerramento de segurança e desempenho — ENC-001

Em 15/12/2026, a campanha de segurança e
desempenho foi concluída, integrada à branch
principal e validada em produção no Cloudflare Pages.

#### Resultados finais

- Pull Request #2 integrado com sucesso.
- Sete commits da campanha incorporados à main.
- Integridade do JavaScript em produção confirmada.
- Regressão funcional em produção: 39/39.
- Isolamento de arquivos internos: 13/13.
- Erros inesperados no Console: 0.
- Violações inesperadas da CSP: 0.
- CLS igual a zero nos três perfis da validação manual.
- Ausência de alertas de Forced Reflow nas três
  gravações manuais finais.
- Preservação da política de noindex.

A campanha foi aprovada nas condições avaliadas,
com resultados, limitações e referências de
rollback devidamente documentados.

[Relatório de encerramento](docs/ENC-001-encerramento.md)

---

## 📊 Resultados atuais de desempenho — produção

Auditoria realizada em **19 de dezembro de 2026**, na versão pública regularizada, utilizando o Google PageSpeed Insights.

- **Commit avaliado:** `6dbeb35`
- **Deployment:** `9f4806a5`
- **Metodologia:** três rodadas por perfil, consolidadas pela mediana.

### Pontuações consolidadas

| Categoria | Mobile | Desktop |
| --- | ---: | ---: |
| Desempenho | 99/100 | 100/100 |
| Acessibilidade | 100/100 | 100/100 |
| Práticas recomendadas | 100/100 | 100/100 |
| SEO | 69/100 | 69/100 |
| Navegação agêntica | 2/4 | 2/4 |

### Métricas de carregamento

| Métrica | Mobile | Desktop |
| --- | ---: | ---: |
| First Contentful Paint (FCP) | 1,5 s | 0,4 s |
| Largest Contentful Paint (LCP) | 1,5 s | 0,4 s |
| Total Blocking Time (TBT) | 0 ms | 0 ms |
| Cumulative Layout Shift (CLS) | 0,020 | 0,046 |
| Speed Index | 2,6 s | 1,0 s |

As 30 medições individuais permaneceram na faixa verde do Lighthouse.

A pontuação de SEO reflete a restrição intencional de indexação do projeto demonstrativo.

Os resultados são provenientes de testes de laboratório, sem dados de campo disponíveis.

### Evidências da versão pública

- [Relatório técnico completo — PUB-003](docs/performance/PUB-003-relatorio-producao.md)
- [PageSpeed Insights — terceira rodada Mobile](docs/performance/evidencias-pub-003/mobile-r3.webp)
- [PageSpeed Insights — terceira rodada Desktop](docs/performance/evidencias-pub-003/desktop-r3.webp)

---

## 📊 Resultados históricos de desempenho

Auditoria realizada em **05 de dezembro de 2026**, utilizando o Google PageSpeed Insights na versão publicada do projeto.

**Commit de referência:** `fba3320`

### Pontuações obtidas

| Categoria | Mobile | Desktop |
| --- | ---: | ---: |
| Desempenho | 100/100 | 100/100 |
| Acessibilidade | 100/100 | 100/100 |
| Práticas recomendadas | 100/100 | 100/100 |
| SEO | 100/100 | 100/100 |

### Métricas de carregamento

| Métrica | Mobile | Desktop |
| --- | ---: | ---: |
| First Contentful Paint (FCP) | 1,5 s | 0,4 s |
| Largest Contentful Paint (LCP) | 1,5 s | 0,4 s |
| Total Blocking Time (TBT) | 0 ms | 0 ms |
| Cumulative Layout Shift (CLS) | 0,018 | 0,039 |

### Evolução das pontuações

| Etapa | Mobile | Desktop |
| --- | ---: | ---: |
| Antes da última etapa de otimização | 79 | 96 |
| Primeira auditoria após publicação | 96 | 100 |
| Segunda auditoria após publicação | 100 | 100 |

### Comparativo de métricas

| Indicador | Antes | Depois | Redução observada |
| --- | ---: | ---: | ---: |
| LCP Mobile | 4,6 s | 1,5 s | 67,4% |
| LCP Desktop | 0,9 s | 0,4 s | 55,6% |
| FCP Mobile | 1,8 s | 1,5 s | 16,7% |
| TBT Mobile | 120 ms | 0 ms | 100% |
| CLS Desktop | 0,106 | 0,039 | 63,2% |

Os resultados foram obtidos preservando a proposta visual e as funcionalidades do projeto.

As diferenças representam a evolução observada entre auditorias, não o impacto isolado de uma única alteração.

> Os resultados correspondem à versão avaliada em
> 05/12/2026, anterior à regularização dos recursos
> visuais. Não representam uma nova medição desta
> edição pública.

### Evidências das auditorias

As evidências originais da auditoria realizada em
05/12/2026 permanecem preservadas no repositório
privado de desenvolvimento.

As evidências da edição pública estão disponíveis no [relatório de auditoria em produção](docs/performance/PUB-003-relatorio-producao.md).

### Observações sobre as auditorias

Os resultados apresentados são provenientes de testes de laboratório e podem variar conforme as condições de execução, rede, dispositivo e disponibilidade dos recursos externos.

As pontuações automatizadas não substituem testes com usuários reais nem garantem conformidade integral com padrões de acessibilidade.

A auditoria complementar de navegação agêntica apresentou resultado de 2/4 em mobile e desktop.

[Executar uma nova análise no PageSpeed Insights](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fassados-jacks.pages.dev%2F)

---

## 🔬 Metodologia de otimização

O processo de melhoria foi orientado por evidências, evitando alterações sem avaliação prévia.

1. Realização de auditorias de desempenho.
2. Identificação de gargalos de carregamento.
3. Inspeção de requisições no Chrome DevTools.
4. Análise do caminho crítico de renderização.
5. Isolamento de recursos para investigação.
6. Formulação de hipóteses de melhoria.
7. Implementação incremental das alterações.
8. Testes em condições simuladas de CPU e rede.
9. Validação visual e funcional.
10. Revisão das alterações com Git.
11. Publicação em produção.
12. Repetição das auditorias.

Essa abordagem permitiu avaliar os resultados das alterações e reduzir o risco de regressões durante a otimização.

---

## ✅ Validação funcional

Antes da publicação da etapa final de otimização, foram realizados testes manuais dos seguintes componentes:

- [x] Loader e vídeo do Hero.
- [x] Abertura e fechamento do menu mobile.
- [x] Indicador de rolagem exclusivo para desktop.
- [x] Animações das seções.
- [x] Ícones SVG.
- [x] Calculadora de churrasco.
- [x] Formulário demonstrativo de reservas.
- [x] Botão flutuante do WhatsApp.
- [x] Botão de retorno ao topo.
- [x] Verificação de novos erros no console.

**Resultado: 10 de 10 testes funcionais aprovados.**

---

## 📂 Estrutura do projeto

```
assados-jacks/
├── assets/
│   ├── fonts/
│   │   ├── cinzel/
│   │   └── poppins/
│   ├── icons/
│   ├── img/
│   │   ├── clientes/
│   │   ├── cortes/
│   │   ├── galeria/
│   │   ├── hero/
│   │   ├── sobre/
│   │   └── og-image.jpg
│   └── videos/
├── css/
│   ├── style.css
│   └── responsive.css
├── docs/
│   ├── performance/
│   │   ├── PERF-001.4-relatorio.md
│   │   ├── PERF-001.5.1-relatorio.md
│   │   ├── PERF-001.5.3-relatorio.md
│   │   ├── PERF-001.6-relatorio.md
│   │   ├── PUB-003-relatorio-producao.md
│   │   └── evidencias-pub-003/
│   └── ENC-001-encerramento.md
├── js/
│   └── script.js
├── _headers
├── .gitignore
├── build.sh
├── CREDITS.md
├── favicon.ico
├── index.html
├── LICENSE
├── manifest.json
├── README.md
└── robots.txt
```

---

## 💻 Execução local

### Pré-requisitos

- Navegador moderno.
- Visual Studio Code.
- Extensão Live Server.
- Git, caso seja necessário clonar o repositório.

### Executando o projeto

1. Obtenha acesso ao código-fonte.
2. Abra a pasta do projeto no Visual Studio Code.
3. Localize o arquivo `index.html`.
4. Execute a opção `Open with Live Server`.
5. Acesse o endereço disponibilizado pelo servidor local.

O projeto não exige instalação de pacotes npm ou compilação para sua execução básica.

---

## ☁️ Hospedagem e versionamento

O projeto utiliza Git para controle de versões, GitHub para armazenamento do código-fonte e Cloudflare Pages para hospedagem.

As implantações automáticas estão desativadas. A publicação da versão pública ocorre manualmente a partir da branch `main`, utilizando o Wrangler e o diretório `dist/`, gerado pelo comando `bash build.sh`.

### Fluxo de desenvolvimento

```
Desenvolvimento local
        ↓
Testes e validação
        ↓
Revisão das alterações
        ↓
Commit
        ↓
GitHub
    ↓
Build local (bash build.sh)
    ↓
Homologação (quando aplicável)
    ↓
Deploy manual com Wrangler
    ↓
Cloudflare Pages
        ↓
Validação em produção
```

As mensagens de commit seguem uma organização inspirada no padrão Conventional Commits.

---

## 🧠 Conhecimentos aplicados

O desenvolvimento deste projeto envolveu conhecimentos nas seguintes áreas:

- Desenvolvimento Front-End.
- Arquitetura de interfaces web.
- Manipulação do DOM.
- Programação orientada a eventos.
- Design responsivo.
- Experiência do usuário.
- Acessibilidade web.
- SEO técnico.
- Web Performance.
- Core Web Vitals.
- Critical Rendering Path.
- Otimização de recursos estáticos.
- Gerenciamento de dependências.
- Debugging.
- Refatoração de código.
- Testes de regressão.
- Controle de versões.
- Implantação contínua.

---

## 📌 Natureza do projeto

Este website possui finalidade exclusivamente educacional e demonstrativa, integrando um portfólio de desenvolvimento web.

Não representa um canal comercial oficial.

Os perfis de avaliação, indicadores comerciais e informações de localização possuem finalidade ilustrativa.

A integração com WhatsApp é mantida para demonstração técnica, sem confirmação de reservas comerciais.

A indexação pelos mecanismos de busca é intencionalmente desativada por meio da diretiva `noindex`, considerando a natureza fictícia e demonstrativa do estabelecimento. O acesso direto ao website permanece disponível.

---

## 📄 Licenciamento

O código-fonte autoral deste projeto é disponibilizado
para consulta, demonstração e avaliação profissional,
conforme as condições descritas no arquivo [LICENSE](LICENSE).

As bibliotecas, fontes e demais recursos de terceiros
permanecem sujeitos às suas respectivas licenças.

A procedência dos recursos visuais e as informações
sobre as dependências estão documentadas em
[CREDITS.md](CREDITS.md).

---

## 👨‍💻 Desenvolvedor

**Iury Silva**

Desenvolvimento Web | Front-End

[![GitHub](https://img.shields.io/badge/GitHub-iuryDv-181717?style=for-the-badge&logo=github)](https://github.com/iuryDv)

---

<p align="center">
  Desenvolvido com foco em qualidade, desempenho e evolução contínua.
</p>
