
(function () {
  window.APOSTILAS_BIBLIOTECA = Array.isArray(window.APOSTILAS_BIBLIOTECA)
    ? window.APOSTILAS_BIBLIOTECA
    : [];

  const apostila = {
    id: "sp-aguas-ciencia-dados-modelagem",
    concursoId: "sp-aguas",
    orgao: "SP Águas",
    eixo: "Conhecimentos Específicos",
    banca: "FGV",
    titulo: "Ciência de Dados, Modelagem e Automação Regulatória",
    subtitulo: "Python, Pandas, estatística descritiva, Machine Learning e análise de resultados",

    modulos: [
      {
        id: "cd-mod-1",
        titulo: "Python e Manipulação de Dados com Pandas",
        resumoCurto: "Lógica de programação, estruturas de dados, leitura, filtros e agregações.",
        secoes: [
          {
            heading: "1. Ciência de Dados e análise de informações",
            texto: "Ciência de Dados é uma área que utiliza métodos estatísticos, programação e conhecimento do domínio para extrair informações úteis de conjuntos de dados. Na SP Águas, pode apoiar a análise de outorgas, monitoramento de reservatórios, fiscalização e planejamento dos recursos hídricos.",
            bullets: [
              "Dados estruturados: organizados em linhas e colunas, como tabelas de usuários e outorgas.",
              "Dados não estruturados: documentos, imagens, relatórios e arquivos de texto.",
              "Análise exploratória: etapa inicial para conhecer os dados, identificar padrões, inconsistências e valores ausentes.",
              "Automação: execução de tarefas repetitivas por meio de scripts e rotinas programadas."
            ]
          },
          {
            heading: "2. Fundamentos de Python",
            texto: "Python é uma linguagem de programação de alto nível, conhecida pela sintaxe legível e pelo amplo uso em automação, análise de dados e aprendizado de máquina.",
            bullets: [
              "Variáveis armazenam valores.",
              "Listas armazenam coleções ordenadas e mutáveis.",
              "Dicionários armazenam pares de chave e valor.",
              "Estruturas condicionais utilizam if, elif e else.",
              "Estruturas de repetição utilizam for e while.",
              "Funções são definidas com def e permitem reutilizar código."
            ],
            codigoSql:
              "# Variáveis e estruturas de dados\nmunicipio = 'Campinas'\nvazoes = [12.5, 15.0, 18.2, 14.7]\n\n# Condicional\nif len(vazoes) > 0:\n    print('Quantidade de registros:', len(vazoes))\n\n# Função\ndef calcular_media(valores):\n    return sum(valores) / len(valores)\n\nprint(calcular_media(vazoes))"
          },
          {
            heading: "3. Biblioteca Pandas",
            texto: "Pandas é uma biblioteca Python utilizada para manipular e analisar dados tabulares. Seus principais objetos são Series, que representam uma sequência de valores, e DataFrame, que representa uma tabela de dados.",
            bullets: [
              "DataFrame: estrutura bidimensional organizada em linhas e colunas.",
              "Series: estrutura unidimensional.",
              "read_csv(): leitura de arquivos CSV.",
              "read_excel(): leitura de planilhas Excel.",
              "head(): visualização das primeiras linhas.",
              "info(): informações sobre colunas e tipos de dados.",
              "describe(): resumo estatístico dos dados."
            ],
            codigoSql:
              "import pandas as pd\n\n# Leitura de arquivo CSV\ndados = pd.read_csv('outorgas.csv')\n\n# Visualização inicial\nprint(dados.head())\n\n# Estrutura e resumo\nprint(dados.info())\nprint(dados.describe())"
          },
          {
            heading: "4. Filtros e seleção de dados",
            texto: "Filtros permitem selecionar registros que atendem a determinadas condições. Na análise regulatória, podem ser utilizados para localizar outorgas ativas, municípios específicos ou registros que ultrapassam determinados limites.",
            bullets: [
              "Seleção de colunas: dados['municipio'].",
              "Filtro simples: dados[dados['status'] == 'ATIVA'].",
              "Múltiplas condições: utilizar & para E e | para OU.",
              "Valores ausentes: isna() e notna().",
              "Remoção de duplicidades: drop_duplicates()."
            ],
            codigoSql:
              "# Filtrar somente outorgas ativas\nativas = dados[dados['status'] == 'ATIVA']\n\n# Filtrar vazões superiores a 100\nvazoes_altas = dados[dados['vazao'] > 100]\n\n# Verificar valores ausentes\nausentes = dados.isna().sum()\n\n# Remover registros duplicados\nlimpos = dados.drop_duplicates()"
          },
          {
            heading: "5. Agrupamento e agregação",
            texto: "Agrupar dados significa reunir registros que possuem uma característica em comum e calcular indicadores para cada grupo.",
            bullets: [
              "groupby(): agrupa registros por uma ou mais colunas.",
              "sum(): calcula a soma.",
              "mean(): calcula a média.",
              "count(): conta registros.",
              "agg(): permite aplicar diferentes operações."
            ],
            codigoSql:
              "# Total de vazão por município\nresultado = dados.groupby('municipio')['vazao'].sum()\n\n# Média e quantidade por município\nresumo = dados.groupby('municipio').agg(\n    media_vazao=('vazao', 'mean'),\n    quantidade=('vazao', 'count')\n)\n\nprint(resumo)"
          }
        ]
      },
      {
        id: "cd-mod-2",
        titulo: "Estatística Descritiva e Análise de Dados",
        resumoCurto: "Média, mediana, moda, variância, desvio-padrão, correlação e tendências.",
        secoes: [
          {
            heading: "1. Medidas de posição",
            texto: "As medidas de posição representam características centrais de um conjunto de dados.",
            bullets: [
              "Média: soma dos valores dividida pela quantidade de observações.",
              "Mediana: valor central após ordenar os dados.",
              "Moda: valor que aparece com maior frequência.",
              "A média é sensível a valores extremos.",
              "A mediana costuma representar melhor conjuntos com forte assimetria."
            ],
            tabela: {
              colunas: ["Valores", "Medida", "Resultado"],
              linhas: [
                ["2, 4, 6, 8, 10", "Média", "6"],
                ["2, 4, 6, 8, 10", "Mediana", "6"],
                ["2, 2, 3, 4, 5", "Moda", "2"]
              ]
            }
          },
          {
            heading: "2. Medidas de dispersão",
            texto: "As medidas de dispersão indicam o quanto os valores estão espalhados em relação ao centro da distribuição.",
            bullets: [
              "Amplitude: diferença entre o maior e o menor valor.",
              "Variância: medida da dispersão dos valores em relação à média, considerando os desvios ao quadrado.",
              "Desvio-padrão: raiz quadrada da variância.",
              "Desvio-padrão baixo indica valores mais próximos da média.",
              "Desvio-padrão alto indica maior dispersão."
            ],
            alertaFgv: "Não confunda medida de posição com medida de dispersão. Média e mediana indicam localização; variância e desvio-padrão indicam espalhamento."
          },
          {
            heading: "3. Exemplo de cálculo",
            texto: "Considere os volumes registrados: 10, 12, 14, 16 e 18. A média é 14 e a mediana também é 14. A amplitude é 8, pois 18 menos 10 é igual a 8.",
            codigoSql:
              "import statistics as st\n\nvalores = [10, 12, 14, 16, 18]\n\nprint('Media:', st.mean(valores))\nprint('Mediana:', st.median(valores))\nprint('Variancia amostral:', st.variance(valores))\nprint('Desvio padrao amostral:', st.stdev(valores))"
          },
          {
            heading: "4. Correlação linear",
            texto: "Correlação linear mede a intensidade e a direção da associação linear entre duas variáveis. O coeficiente de correlação de Pearson varia de -1 a +1.",
            bullets: [
              "Próximo de +1: associação linear positiva forte.",
              "Próximo de -1: associação linear negativa forte.",
              "Próximo de 0: ausência de associação linear significativa.",
              "Correlação positiva: quando uma variável aumenta, a outra tende a aumentar.",
              "Correlação negativa: quando uma variável aumenta, a outra tende a diminuir."
            ],
            alertaFgv: "Correlação não significa causalidade. Duas variáveis podem variar juntas sem que uma seja responsável pela mudança da outra."
          },
          {
            heading: "5. Análise de tendências",
            texto: "A análise de tendências observa o comportamento dos dados ao longo do tempo para identificar padrões, crescimento, redução ou estabilidade.",
            bullets: [
              "Tendência crescente: valores apresentam aumento ao longo do período.",
              "Tendência decrescente: valores apresentam redução.",
              "Estabilidade: valores permanecem aproximadamente constantes.",
              "Sazonalidade: padrões que se repetem em períodos específicos.",
              "Séries históricas podem apoiar o planejamento e o monitoramento hídrico."
            ],
            codigoSql:
              "import pandas as pd\n\nserie = pd.DataFrame({\n    'mes': ['Jan', 'Fev', 'Mar', 'Abr'],\n    'volume': [100, 120, 135, 150]\n})\n\nserie['variacao'] = serie['volume'].diff()\nprint(serie)"
          }
        ]
      },
      {
        id: "cd-mod-3",
        titulo: "Aprendizado de Máquina (Machine Learning)",
        resumoCurto: "Aprendizado supervisionado, não supervisionado, classificação, regressão e agrupamento.",
        secoes: [
          {
            heading: "1. O que é Machine Learning?",
            texto: "Machine Learning, ou aprendizado de máquina, é uma área da inteligência artificial que desenvolve modelos capazes de identificar padrões nos dados e produzir previsões ou classificações.",
            bullets: [
              "O modelo aprende padrões a partir de exemplos.",
              "Os dados utilizados influenciam diretamente a qualidade do modelo.",
              "O treinamento ajusta o modelo para identificar relações nos dados.",
              "A avaliação verifica se o modelo apresenta resultados adequados."
            ]
          },
          {
            heading: "2. Aprendizado supervisionado",
            texto: "No aprendizado supervisionado, o modelo é treinado com dados que possuem respostas conhecidas, chamadas de rótulos ou variáveis-alvo.",
            bullets: [
              "Classificação: prevê categorias ou classes.",
              "Regressão: prevê valores numéricos contínuos.",
              "Exemplo de classificação: identificar se uma ocorrência representa risco alto ou baixo.",
              "Exemplo de regressão: estimar o volume de água de um reservatório."
            ],
            tabela: {
              colunas: ["Tipo", "Objetivo", "Exemplo"],
              linhas: [
                ["Classificação", "Prever uma categoria", "Risco alto ou baixo"],
                ["Regressão", "Prever um número", "Volume estimado em m³"]
              ]
            }
          },
          {
            heading: "3. Aprendizado não supervisionado",
            texto: "No aprendizado não supervisionado, os dados não possuem rótulos previamente definidos. O algoritmo procura estruturas, grupos e padrões.",
            bullets: [
              "Agrupamento (clustering): reúne registros semelhantes.",
              "Segmentação: identifica grupos com características próximas.",
              "Pode ser utilizado para identificar perfis de usuários ou padrões de consumo.",
              "O algoritmo não recebe previamente a resposta correta de cada registro."
            ],
            alertaFgv: "A principal diferença é que o aprendizado supervisionado utiliza dados rotulados, enquanto o não supervisionado busca padrões sem rótulos prévios."
          },
          {
            heading: "4. Treinamento e teste",
            texto: "É comum dividir os dados em conjuntos de treinamento e teste. O primeiro é utilizado para ajustar o modelo; o segundo permite avaliar seu desempenho em dados não utilizados durante o treinamento.",
            bullets: [
              "Dados de treinamento: utilizados para ajustar o modelo.",
              "Dados de teste: utilizados para avaliar o desempenho.",
              "Overfitting: quando o modelo se ajusta excessivamente aos dados de treinamento e generaliza mal.",
              "Generalização: capacidade de apresentar resultados adequados em novos dados."
            ]
          }
        ]
      },
      {
        id: "cd-mod-4",
        titulo: "Avaliação de Modelos e Matriz de Confusão",
        resumoCurto: "Matriz de confusão, acurácia, precisão, recall e interpretação dos resultados.",
        secoes: [
          {
            heading: "1. Matriz de confusão",
            texto: "A matriz de confusão compara as classificações realizadas pelo modelo com os resultados reais. Ela permite identificar acertos e erros de classificação.",
            tabela: {
              colunas: ["Resultado", "Significado"],
              linhas: [
                ["Verdadeiro positivo (VP)", "Modelo prevê positivo e o resultado real é positivo."],
                ["Verdadeiro negativo (VN)", "Modelo prevê negativo e o resultado real é negativo."],
                ["Falso positivo (FP)", "Modelo prevê positivo, mas o resultado real é negativo."],
                ["Falso negativo (FN)", "Modelo prevê negativo, mas o resultado real é positivo."]
              ]
            }
          },
          {
            heading: "2. Acurácia",
            texto: "Acurácia representa a proporção de previsões corretas em relação ao total de previsões realizadas.",
            codigoSql:
              "Acuracia = (VP + VN) / (VP + VN + FP + FN)",
            bullets: [
              "Considera os verdadeiros positivos e verdadeiros negativos.",
              "Pode ser enganosa quando as classes possuem quantidades muito diferentes de registros."
            ]
          },
          {
            heading: "3. Precisão (Precision)",
            texto: "Precisão indica, entre todas as previsões positivas realizadas pelo modelo, quantas estavam corretas.",
            codigoSql:
              "Precisao = VP / (VP + FP)",
            bullets: [
              "Ajuda a avaliar a quantidade de falsos positivos.",
              "É importante quando previsões positivas incorretas geram custos ou intervenções desnecessárias."
            ]
          },
          {
            heading: "4. Recall (Sensibilidade)",
            texto: "Recall indica, entre todos os casos realmente positivos, quantos foram identificados corretamente pelo modelo.",
            codigoSql:
              "Recall = VP / (VP + FN)",
            bullets: [
              "Ajuda a avaliar a quantidade de falsos negativos.",
              "É importante quando deixar de identificar um evento de risco pode gerar consequências graves."
            ]
          },
          {
            heading: "5. Exemplo aplicado à regulação hídrica",
            texto: "Imagine um modelo que identifica situações de risco em reservatórios. Um falso negativo ocorre quando o sistema não identifica um reservatório que realmente apresenta risco. Um falso positivo ocorre quando o sistema aponta risco em um reservatório que não apresenta aquela condição.",
            bullets: [
              "A escolha da métrica depende do objetivo da análise.",
              "Recall elevado pode ser importante quando se deseja reduzir a quantidade de situações de risco não identificadas.",
              "Precisão elevada pode ser importante quando é necessário reduzir alertas incorretos.",
              "A interpretação dos indicadores deve considerar os impactos operacionais."
            ],
            alertaFgv: "Precisão e recall não são sinônimos. Precisão considera as previsões positivas; recall considera os casos realmente positivos."
          }
        ]
      }
    ],

    exercicios: [
      {
        id: "cd-q1",
        enunciado: "No Pandas, qual função é utilizada para carregar um arquivo CSV em um DataFrame?",
        opcoes: [
          "A) pd.open_csv()",
          "B) pd.read_csv()",
          "C) pd.load_data()",
          "D) pd.import_csv()"
        ],
        correta: 1,
        comentario: "A função read_csv() realiza a leitura de arquivos CSV e retorna um DataFrame."
      },
      {
        id: "cd-q2",
        enunciado: "Uma equipe deseja identificar o valor central de uma série de dados ordenados. Qual medida deve utilizar?",
        opcoes: [
          "A) Variância",
          "B) Desvio-padrão",
          "C) Mediana",
          "D) Amplitude"
        ],
        correta: 2,
        comentario: "A mediana representa o valor central de um conjunto de dados ordenado."
      },
      {
        id: "cd-q3",
        enunciado: "Qual alternativa descreve corretamente o aprendizado supervisionado?",
        opcoes: [
          "A) Trabalha exclusivamente com dados sem rótulos.",
          "B) Utiliza dados de treinamento com respostas conhecidas.",
          "C) Não necessita de avaliação.",
          "D) Realiza apenas agrupamentos."
        ],
        correta: 1,
        comentario: "O aprendizado supervisionado utiliza exemplos rotulados para treinar o modelo."
      },
      {
        id: "cd-q4",
        enunciado: "Um modelo precisa identificar reservatórios que realmente apresentam risco, reduzindo os casos de risco não detectados. Qual métrica merece atenção especial?",
        opcoes: [
          "A) Recall",
          "B) Amplitude",
          "C) Moda",
          "D) Variância"
        ],
        correta: 0,
        comentario: "Recall mede a proporção de casos realmente positivos identificados corretamente. É importante para reduzir falsos negativos."
      },
      {
        id: "cd-q5",
        enunciado: "Qual afirmação sobre correlação linear está correta?",
        opcoes: [
          "A) Correlação sempre comprova causalidade.",
          "B) Correlação mede somente diferenças entre médias.",
          "C) Correlação avalia a direção e a intensidade da associação linear entre variáveis.",
          "D) Correlação somente pode assumir valores positivos."
        ],
        correta: 2,
        comentario: "O coeficiente de Pearson varia de -1 a +1 e indica direção e intensidade da associação linear."
      },
      {
        id: "cd-q6",
        enunciado: "Em Machine Learning, qual técnica é utilizada para agrupar registros semelhantes sem rótulos prévios?",
        opcoes: [
          "A) Regressão supervisionada",
          "B) Classificação supervisionada",
          "C) Agrupamento (clustering)",
          "D) Validação de formulário"
        ],
        correta: 2,
        comentario: "Clustering é uma técnica de aprendizado não supervisionado que identifica grupos de registros semelhantes."
      }
    ]
  };

  const indice = window.APOSTILAS_BIBLIOTECA.findIndex(
    item => item.id === apostila.id
  );

  if (indice >= 0) {
    window.APOSTILAS_BIBLIOTECA[indice] = apostila;
  } else {
    window.APOSTILAS_BIBLIOTECA.push(apostila);
  }

})();
