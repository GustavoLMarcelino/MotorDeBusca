# Relatório de Uso de IA

## Projeto

Motor de Busca em Documentos com Algoritmos de Substring Search e Observabilidade.

Este relatório descreve como ferramentas de Inteligência Artificial foram utilizadas como apoio durante o desenvolvimento do projeto, conforme solicitado no enunciado da atividade.

---

## Ferramentas utilizadas

- ChatGPT
- Codex

As ferramentas foram utilizadas como apoio para planejamento, organização do código, revisão de requisitos, geração de exemplos, documentação e ajustes técnicos. Todo o conteúdo foi revisado e adaptado manualmente durante o desenvolvimento.

---

## Prompts principais utilizados

### Prompt 1 — Estrutura inicial do projeto

**Prompt utilizado:**

> Preciso desenvolver um projeto web chamado Motor de Busca em Documentos.  
> O sistema deve permitir upload de arquivo TXT, escolha de algoritmo de busca via dropdown, campo para termo pesquisado e área de resultado com encontrado, ocorrências, posições, tempo de execução, N e M.  
> O projeto deve implementar os algoritmos Naive, Rabin-Karp, KMP e Boyer-Moore usando Strategy Pattern.  
> Também precisa ter OpenTelemetry e dashboard com Grafana, Prometheus e Tempo usando Docker.  
> Monte uma estrutura de projeto organizada com README, testes e documentação.

**O que a IA ajudou a produzir:**

A IA ajudou a definir a estrutura inicial do projeto, separando a aplicação, os algoritmos de busca, a instrumentação de observabilidade, os arquivos de configuração do Docker e a documentação.

**O que foi ajustado manualmente:**

Foram revisadas as pastas, os nomes dos arquivos, os comandos de execução e a organização do README para ficar compatível com a forma de entrega do trabalho.

**Onde a IA foi genérica ou precisou de correção:**

Inicialmente, a IA apresentou uma estrutura muito completa, mas algumas partes precisaram ser conferidas manualmente para garantir que realmente atendiam ao enunciado e que os comandos funcionavam no ambiente local.

---

### Prompt 2 — Implementação dos algoritmos

**Prompt utilizado:**

> Implemente os algoritmos de substring search Naive, Rabin-Karp, KMP e Boyer-Moore em JavaScript.  
> Todos devem seguir uma interface comum de Strategy Pattern, recebendo texto e padrão e retornando posições encontradas, número de ocorrências, tempo de execução e status encontrado ou não encontrado.  
> Não utilize indexOf(), includes(), contains() ou funções prontas de busca na implementação dos algoritmos.

**O que a IA ajudou a produzir:**

A IA ajudou na implementação dos quatro algoritmos de busca, mantendo uma estrutura comum para que todos pudessem ser usados pela mesma interface.

**O que foi ajustado manualmente:**

Foram revisadas as funções para garantir que nenhuma busca pronta, como `indexOf()` ou `includes()`, fosse usada dentro dos algoritmos. Também foram feitos testes com diferentes textos e padrões para verificar se as posições retornadas estavam corretas.

**Onde a IA foi genérica ou precisou de correção:**

Algumas explicações iniciais dos algoritmos estavam muito teóricas. Foi necessário adaptar o código e os comentários para ficarem mais claros e próximos do funcionamento real do projeto.

---

### Prompt 3 — Busca sem diferenciar maiúsculas e minúsculas

**Prompt utilizado:**

> Você está trabalhando em um projeto web chamado Motor de Busca em Documentos.  
> Preciso ajustar a busca para ser case-insensitive, ou seja, não diferenciar letras maiúsculas e minúsculas.  
> Antes de chamar o algoritmo, normalize o texto e o padrão usando toLowerCase().  
> Preserve o texto original para exibição, garanta que as posições continuem corretas e não altere a lógica interna dos algoritmos.

**O que a IA ajudou a produzir:**

A IA ajudou a identificar que o melhor ponto para aplicar a normalização era antes da chamada da estratégia de busca, sem alterar o funcionamento interno dos algoritmos.

**O que foi ajustado manualmente:**

Foi testado manualmente se buscas como `palavra`, `Palavra` e `PALAVRA` retornavam os mesmos resultados quando o texto continha variações de maiúsculas e minúsculas.

**Onde a IA foi genérica ou precisou de correção:**

A IA sugeriu uma solução simples com `toLowerCase()`, mas foi necessário validar manualmente se as posições continuavam corretas em relação ao texto original.

---

### Prompt 4 — Explicação de N, M e posições

**Prompt utilizado:**

> Explique de forma simples o que são N, M e posições encontradas em um algoritmo de substring search, para eu conseguir explicar isso na apresentação do trabalho.

**O que a IA ajudou a produzir:**

A IA ajudou a criar uma explicação simples para a apresentação:
- N representa o tamanho total do texto.
- M representa o tamanho do padrão pesquisado.
- As posições representam os índices onde o padrão começa dentro do texto.

**O que foi ajustado manualmente:**

A explicação foi adaptada para uma linguagem mais natural, pensando na apresentação em vídeo.

**Onde a IA foi genérica ou precisou de correção:**

A explicação inicial estava muito formal, então foi simplificada para facilitar a fala durante a apresentação.

---

### Prompt 5 — Docker, Grafana e observabilidade

**Prompt utilizado:**

> Explique como usar Docker e Grafana no projeto.  
> O projeto utiliza OpenTelemetry, Prometheus, Tempo e Grafana.  
> Preciso entender o que cada ferramenta faz e como mostrar isso na apresentação.

**O que a IA ajudou a produzir:**

A IA ajudou a diferenciar o papel de cada ferramenta:
- Docker: usado para subir os serviços.
- OpenTelemetry: usado para coletar dados de telemetria.
- Prometheus: usado para métricas.
- Tempo: usado para traces.
- Grafana: usado para visualizar os dados em dashboards.

**O que foi ajustado manualmente:**

Foi necessário testar os comandos no ambiente local, abrir o Grafana no navegador e realizar buscas na aplicação para gerar dados reais no dashboard.

**Onde a IA foi genérica ou precisou de correção:**

A IA explicou o funcionamento geral, mas a verificação das portas corretas e dos serviços ativos precisou ser feita manualmente no computador.

---

## O que a IA ajudou a produzir ou aprender

A IA ajudou principalmente em:

- Organização inicial do projeto.
- Estruturação dos algoritmos com Strategy Pattern.
- Explicação dos algoritmos Naive, Rabin-Karp, KMP e Boyer-Moore.
- Criação do README.
- Criação dos documentos de teste.
- Explicação de conceitos como N, M, posições e tempo de execução.
- Apoio na configuração de observabilidade com Docker, OpenTelemetry e Grafana.
- Preparação do roteiro de apresentação.

---

## O que foi corrigido ou ajustado manualmente

Durante o desenvolvimento, foram feitos ajustes manuais em:

- Testes dos algoritmos.
- Validação das posições retornadas.
- Ajuste da busca para não diferenciar maiúsculas e minúsculas.
- Conferência dos resultados exibidos na interface.
- Execução local do projeto.
- Teste do Docker e do Grafana.
- Organização final do repositório.
- Revisão do README e dos documentos de apoio.

---

## Onde a IA errou ou foi genérica demais

A IA foi útil como apoio, mas alguns pontos exigiram revisão:

- Algumas respostas vieram muito genéricas e precisaram ser adaptadas ao enunciado real.
- A configuração de Docker e Grafana precisou ser testada manualmente, pois pode variar conforme o ambiente.
- Algumas explicações dos algoritmos estavam formais demais e foram simplificadas para apresentação.
- Foi necessário verificar manualmente se os algoritmos não usavam funções prontas de busca.
- A medição de tempo em milissegundos variava entre execuções, então foi necessário entender que isso é normal por depender do ambiente de execução.

---

## Considerações finais

O uso de IA foi feito como apoio ao desenvolvimento e aprendizado. As sugestões geradas foram revisadas, testadas e adaptadas manualmente. A implementação final foi validada com testes práticos na aplicação e com diferentes documentos de texto.