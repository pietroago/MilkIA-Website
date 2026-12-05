# Validação, massa de teste e desempenho

## Fluxo sintético

O teste de integração com `FakeRufasRunner` percorreu o desenho Morris, 60 rodadas artificiais, ETL, Parquet, DuckDB e análise de sensibilidade. Os sete testes de integração passaram. Cada saída sintética tem 365 dias; esses dados validam a integração, não o modelo biológico.

## Execução com RuFaS real

O RuFaS v1.0.3 foi executado pelo runner do MILKIA no template `example_freestall_dairy`. Uma rodada de protótipo produziu 24.455 linhas no ETL, 67 variáveis e 365 dias. O ensemble Morris usou 60 amostras e quatro parâmetros de tamanho do rebanho: 60/60 rodadas foram válidas e processadas, totalizando 1.467.300 linhas fato. O ETL registrou 364 dias por rodada. O ensemble levou 489,74 segundos nesta máquina.

Esses números demonstram o funcionamento técnico do caminho RuFaS → runner → ETL → análise. Não são calibração ou validação científica nem previsão de uma fazenda real. A instalação atual está local; a plataforma ainda não foi publicada externamente.

## Evidências

Os relatórios detalhados, manifestos, desenhos, CSVs, workspaces e Parquets ficam no workspace técnico do projeto. Este site apresenta o resumo para leitura pública; os arquivos brutos não fazem parte deste repositório de documentação.
