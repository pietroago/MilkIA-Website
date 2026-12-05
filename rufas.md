# Integração com o RuFaS

## Referências

- [Repositório oficial do RuFaS](https://github.com/RuminantFarmSystems/RuFaS)
- [Documentação oficial do RuFaS](https://ruminantfarmsystems.github.io/RuFaS/)

O RuFaS (Ruminant Farm Systems) é o modelo científico que simula o sistema de produção. O MILKIA prepara a entrada, gerencia a fila, chama o modelo e transforma a saída para consulta.

## Versão

O guia local do MILKIA fixa RuFaS v1.0.3 e o worker Docker é construído com essa versão. A integração depende do formato de `metadata.json`, `task.json`, filtros de saída, diretórios e CSVs. Uma atualização do RuFaS precisa ser validada antes de substituir a versão configurada.

O clone presente no workspace durante o levantamento tinha descrição Git `v1.0.2-4345-g2114532a6`, enquanto seu `pyproject.toml` declarava 1.0.5. Ele não foi usado para produzir as evidências sintéticas.

## Runners

### Runner `cli`

`milkia_engine/rufas/cli_runner.py` executa uma instalação do RuFaS por subprocesso e isola arquivos de cada rodada. Esse é o modo necessário para resultados calculados pelo modelo real.

### Runner `fake`

`milkia_engine/rufas/fake_runner.py` gera uma superfície analítica determinística para exercitar fila, ETL, Parquet e análise. Não contém a biologia do modelo e não deve ser usado para conclusões científicas.

## Reprodutibilidade

Para cada rodada real, guarde a versão/tag do RuFaS, versão do engine, cenário, parâmetros, horizonte, semente, motor, logs e arquivos de saída. Registre também as alterações locais de configuração e a máquina em que rodou.
