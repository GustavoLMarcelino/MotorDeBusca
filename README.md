# Motor de Busca em Documentos

Aplicação web para pesquisar palavras ou trechos em documentos de texto usando algoritmos clássicos de **Substring Search**.

O projeto implementa:

- Upload de arquivo `.txt`
- Escolha do algoritmo em tempo de execução
- Busca por palavra ou trecho
- Exibição de encontrado, ocorrências, posições, tempo, N e M
- Strategy Pattern
- 4 algoritmos implementados
- OpenTelemetry com traces, métricas e logs
- Dashboard no Grafana com Prometheus e Tempo
- Testes automatizados dos algoritmos
- Relatório de uso de IA

---

## Tecnologias utilizadas

- Node.js
- Express
- HTML, CSS e JavaScript
- OpenTelemetry
- Docker Compose
- Prometheus
- Grafana
- Tempo
- OTEL Collector

---

## Algoritmos implementados

### 1. Força Bruta / Naive

Compara o padrão com o texto posição por posição. É simples, mas pode ser mais lento em textos grandes.

Complexidade no pior caso: **O(N × M)**.

### 2. Rabin-Karp

Usa hash para comparar o padrão com janelas do texto. Quando o hash é igual, faz a confirmação caractere por caractere para evitar falso positivo.

Complexidade esperada: **O(N + M)**.

### 3. KMP - Knuth-Morris-Pratt

Cria uma tabela de prefixos, chamada LPS, para evitar comparações repetidas quando ocorre uma falha na busca.

Complexidade garantida: **O(N + M)**.

### 4. Boyer-Moore

Compara o padrão da direita para a esquerda e usa uma tabela de caractere ruim para saltar posições no texto.

Em textos naturais, costuma ser muito eficiente.

---

## Estrutura do projeto

```text
motor-busca-docs/
├── docs/
│   └── roteiro-video.md
├── grafana/
│   ├── dashboards/
│   │   └── motor-busca-dashboard.json
│   └── provisioning/
├── otel-collector/
│   └── otel-collector-config.yml
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── src/
│   ├── otel/
│   │   ├── instrumentation.js
│   │   └── metrics.js
│   ├── strategies/
│   │   ├── BoyerMooreSearch.js
│   │   ├── KMPSearch.js
│   │   ├── NaiveSearch.js
│   │   ├── RabinKarpSearch.js
│   │   ├── SearchResult.js
│   │   └── SearchStrategy.js
│   ├── searchContext.js
│   └── server.js
├── test/
│   └── search.test.js
├── docker-compose.yml
├── Dockerfile
├── package.json
├── prometheus.yml
├── tempo.yml
└── README.md
```

---

## Como executar sem Docker

### 1. Instalar dependências

```bash
npm install
```

### 2. Rodar a aplicação

```bash
npm start
```

### 3. Acessar no navegador

```text
http://localhost:3000
```

---

## Como executar com Docker Compose

Essa é a forma recomendada para rodar a aplicação junto com observabilidade.

```bash
docker compose up --build
```

Depois acesse:

```text
Aplicação: http://localhost:3000
Grafana:   http://localhost:3001
Prometheus: http://localhost:9090
Tempo: http://localhost:3200
```

Login do Grafana:

```text
Usuário: admin
Senha: admin
```

---

## Como usar a aplicação

1. Abra `http://localhost:3000`.
2. Escolha um arquivo `.txt`.
3. Selecione o algoritmo desejado.
4. Digite a palavra ou trecho pesquisado.
5. Clique em **Pesquisar**.
6. Veja os resultados:
   - Encontrado: sim ou não
   - Tempo em milissegundos
   - Número de ocorrências
   - Posições no texto
   - Tamanho do texto, N
   - Tamanho do padrão, M

---

## Como rodar os testes

```bash
npm test
```

Os testes verificam se os quatro algoritmos encontram as mesmas posições para os mesmos textos e padrões.

---

## Observabilidade

A aplicação gera:

### Traces

Um trace por requisição de busca, com spans para:

- leitura do arquivo;
- execução do algoritmo;
- formatação do resultado.

### Métricas

- `search_duration_ms`
- `search_requests_total`
- `document_size_chars`

### Logs

A aplicação registra no console:

- início da busca, com algoritmo, N e M;
- final da busca, com tempo e quantidade de ocorrências.

---

## Dashboard

O dashboard no Grafana exibe:

- tempo médio de busca por algoritmo;
- número de buscas realizadas por algoritmo;
- comparação visual entre algoritmos usando percentil 95 de duração.

Para visualizar dados, execute algumas buscas na aplicação e depois abra o Grafana.

---

## Documentos de teste recomendados

Conforme o enunciado do trabalho, recomenda-se testar com:

- Bíblia em TXT
- Os Lusíadas, de Camões
- A Catedral e o Bazar, de Eric S. Raymond
- Uma obra adicional de domínio público

Esses arquivos não foram incluídos no repositório por questão de tamanho e origem, mas podem ser baixados em fontes públicas.

---

## Observação sobre PDF

O suporte a PDF era bônus. Esta versão implementa o requisito obrigatório de upload TXT e o bônus dos quatro algoritmos.

---

## Uso de IA

O relatório está disponível em:

```text
docs/USO_IA.md
```

---

## Autores

Davi Pereira e Gustavo Marcelino
