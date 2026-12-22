(function () {
  window.APOSTILAS_BIBLIOTECA = [
    {
      id: "sp-aguas-bd-sql",
      titulo: "Banco de Dados Relacionais e SQL",
      orgao: "SP Águas",
      moduloGeral: "Apostila de Estudos",
      capitulos: [
        {
          id: "mod-1",
          titulo: "Módulo 1 — Banco de Dados Relacionais",
          subtitulo: "Aula 1 — Material teórico",
          secoes: [
            {
              heading: "1. O que é um banco de dados?",
              paragrafos: [
                "Um banco de dados é um conjunto organizado de informações armazenadas de maneira estruturada, permitindo consultar, inserir, atualizar e excluir dados.",
                "Na SP Águas, ele centraliza e relaciona municípios, bacias hidrográficas, reservatórios, níveis de água, outorgas, empresas de captação e fiscalizações."
              ],
              lista: [
                "Municípios do Estado de São Paulo",
                "Bacias hidrográficas e reservatórios",
                "Níveis de água e outorgas de uso dos recursos hídricos",
                "Empresas responsáveis pela captação e fiscalizações"
              ]
            },
            {
              heading: "2. O que é um SGBD?",
              paragrafos: [
                "SGBD (Sistema Gerenciador de Banco de Dados) é o software que administra o banco. Exemplos: MySQL, PostgreSQL, Oracle Database, Microsoft SQL Server e MariaDB.",
                "Atenção: SQL não é um SGBD — é a linguagem usada para trabalhar com bancos relacionais."
              ],
              lista: [
                "Armazenar informações e permitir consultas",
                "Controlar alterações, transações e integridade",
                "Gerenciar usuários, permissões e proteção de dados"
              ]
            },
            {
              heading: "3. Tabelas, PK, FK, MER e Integridade",
              paragrafos: [
                "Tabelas organizam dados em colunas (atributos) e linhas (registros). A Chave Primária (PK) identifica cada registro de forma única (sem duplicidade e não nula); a Chave Estrangeira (FK) liga tabelas.",
                "Relacionamentos: 1:1, 1:N (ex.: município e reservatórios) e N:N (ex.: técnicos e fiscalizações, geralmente com tabela associativa).",
                "Integridade: de entidade (PK válida), referencial (FK apontando para registro existente) e de domínio (tipos e regras do campo)."
              ]
            }
          ]
        },
        {
          id: "mod-2",
          titulo: "Módulo 2 — SQL: linguagem de consulta",
          secoes: [
            {
              heading: "Categorias de comandos SQL",
              tabela: {
                colunas: ["Categoria", "Finalidade", "Comandos"],
                linhas: [
                  ["DDL", "Definição de estruturas", "CREATE, ALTER, DROP"],
                  ["DML", "Manipulação de dados", "INSERT, UPDATE, DELETE"],
                  ["DQL", "Consulta de dados", "SELECT"],
                  ["DCL", "Controle de permissões", "GRANT, REVOKE"],
                  ["TCL", "Controle de transações", "COMMIT, ROLLBACK"]
                ]
              }
            },
            {
              heading: "SELECT, WHERE e GROUP BY / HAVING",
              codigo: "SELECT id_municipio, COUNT(*) AS total\nFROM Reservatorios\nGROUP BY id_municipio\nHAVING COUNT(*) > 5;",
              tabela: {
                colunas: ["Operador", "Significado"],
                linhas: [
                  ["=", "Igual"],
                  ["<> / !=", "Diferente"],
                  ["> / <", "Maior / Menor"],
                  [">= / <=", "Maior ou igual / Menor ou igual"]
                ]
              }
            }
          ]
        },
        {
          id: "mod-3",
          titulo: "Módulo 3 — JOIN: relacionando tabelas",
          secoes: [
            {
              heading: "Tipos de JOIN",
              codigo: "SELECT R.nome, M.municipio\nFROM Reservatorios R\nINNER JOIN Municipios M\n  ON R.id_municipio = M.id;",
              lista: [
                "INNER JOIN: apenas registros com correspondência nas duas tabelas.",
                "LEFT JOIN: todos da tabela à esquerda + correspondentes da direita (NULL quando não houver).",
                "RIGHT JOIN: todos da tabela à direita + correspondentes da esquerda.",
                "FULL OUTER JOIN: correspondentes e não correspondentes de ambos os lados (quando suportado pelo SGBD)."
              ]
            }
          ]
        },
        {
          id: "mod-4",
          titulo: "Módulo 4 — Normalização",
          secoes: [
            {
              heading: "Formas normais",
              lista: [
                "1FN: valores atômicos (sem listas em uma célula) e identificação única.",
                "2FN: atende à 1FN e elimina dependências parciais em chave composta.",
                "3FN: atende à 2FN e elimina dependências transitivas entre atributos não chave."
              ]
            }
          ]
        },
        {
          id: "mod-5",
          titulo: "Módulo 5 — Propriedades ACID",
          secoes: [
            {
              heading: "Confiabilidade transacional",
              tabela: {
                colunas: ["Propriedade", "Significado"],
                linhas: [
                  ["Atomicidade", "Executa por inteiro ou não executa (tudo ou nada)."],
                  ["Consistência", "Preserva as regras de integridade e restrições."],
                  ["Isolamento", "Transações simultâneas não interferem indevidamente."],
                  ["Durabilidade", "Transações confirmadas permanecem após falha."]
                ]
              }
            }
          ]
        }
      ],
      exercicios: [
        {
          id: "q1",
          enunciado: "1. Qual comando SQL é utilizado para consultar registros?",
          opcoes: ["INSERT", "SELECT", "UPDATE", "DELETE"],
          correta: 1
        },
        {
          id: "q2",
          enunciado: "2. Qual restrição identifica exclusivamente cada registro?",
          opcoes: ["FOREIGN KEY", "CHECK", "PRIMARY KEY", "DEFAULT"],
          correta: 2
        },
        {
          id: "q3",
          enunciado: "3. Qual cláusula filtra grupos após o GROUP BY?",
          opcoes: ["WHERE", "ORDER BY", "HAVING", "SELECT"],
          correta: 2
        },
        {
          id: "q4",
          enunciado: "4. Qual propriedade ACID garante que uma transação seja integral ou não aconteça?",
          opcoes: ["Consistência", "Durabilidade", "Isolamento", "Atomicidade"],
          correta: 3
        }
      ]
    }
  ];
})();
