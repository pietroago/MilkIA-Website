# Arquitetura e fluxo de dados

## Componentes

| Componente | Papel |
|---|---|
| Front Flutter Web | Formulários, navegação, resultados e documentação de uso. |
| API FastAPI | Valida pedidos, persiste entidades e enfileira rodadas. |
| PostgreSQL | Guarda entidades e estados da fila. |
| Worker | Consome a fila, executa o runner e atualiza os estados. |
| RuFaS | Modelo científico que executa a simulação. |
| ETL e Parquet | Convertem CSVs do modelo em fatos analíticos. |
| DuckDB | Consulta os Parquets para compor séries, indicadores e agregações. |

## Uma rodada ponta a ponta

1. O front envia a fazenda, cenário ou estudo à API.
2. A API valida e registra a rodada pendente no PostgreSQL.
3. O worker busca a rodada e escolhe o runner configurado.
4. O runner gera CSVs no workspace da rodada. `cli` inicia o RuFaS em processo separado; `fake` gera dados sintéticos.
5. O ETL transforma a saída em Parquet em `DATA_ROOT/facts/`.
6. A API consulta os arquivos e responde ao front. Rodadas concluídas podem ser exportadas em CSV.

API e worker precisam compartilhar o mesmo `DATA_ROOT`. Desenhos amostrais ficam em `DATA_ROOT/designs/`; os workspaces são temporários.

## Sensibilidade e alinhamento

O módulo `sensitivity/` gera desenhos Morris, Sobol e fatoriais e calcula índices. Cada rodada de um ensemble recebe `sample_index`. Esse índice liga a resposta ao ponto amostral original, mesmo quando as rodadas terminam fora de ordem.

O conjunto de validação incluído usa Morris com quatro fatores e N=12: `12 × (4 + 1) = 60` amostras. É uma massa técnica sintética, não um estudo de fazenda.

## Estrutura útil no engine

- `core/`: entidades, schemas e regras do domínio.
- `api/`: rotas da API.
- `worker/`: execução assíncrona das rodadas.
- `rufas/`: runners, construção de entradas e ETL de saída.
- `sensitivity/`: amostragem e índices.
- `analytics/`: consulta dos fatos em Parquet.
- `migrations/`: alterações de schema PostgreSQL.
- `tests/`: testes unitários e de integração.
