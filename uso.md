# Como usar

O MILKIA permite registrar fazendas, configurar cenários de “e se”, enviar simulações e interpretar os resultados. A simulação é uma projeção do modelo a partir das informações fornecidas; não é uma medição da propriedade.

## Entrar e navegar

Use as credenciais fornecidas pelo administrador. Em uma instalação local recém-semeada, a conta inicial é `admin@milkia.local` / `milkia2026`.

O menu oferece dois modos:

- **Básico:** fluxo de fazendas e simulações em linguagem direta.
- **Avançado:** cenários, catálogo de variáveis, rodadas e estudos completos de sensibilidade.

Os dois modos usam os mesmos dados. A opção **Documentação** abre o índice de ajuda; o botão **?** mostra o artigo relacionado à tela atual.

## Cadastrar e selecionar uma fazenda

1. Abra **Minhas fazendas** e selecione **Cadastrar minha fazenda**.
2. Informe nome, localização, rebanho, manejo, dieta, área e região.
3. Marque a fazenda no mapa. A localização permite selecionar o clima experimental, quando esse motor estiver disponível.
4. Escolha **Só cadastrar, sem simular** ou **Cadastrar e simular**.

A fazenda ativa aparece no topo da tela. Confirme o nome antes de simular ou comparar resultados.

### Confira os dados

- O arranjo atual exige pelo menos 60 vacas em lactação, incluindo no mínimo 60 ordenhadas no primeiro dia.
- Em **Bezerras**, conte apenas as que ainda mamam; não inclua novilhas.
- O formulário permite até dois talhões, em hectares.
- A produção anual por vaca informada é referência para comparar com a projeção; não entra no cálculo.
- No modo normal, a região não seleciona um clima brasileiro próprio: a simulação usa o clima do exemplo do RuFaS em Wisconsin. Leia o aviso de clima e região.
- O motor Clima do Brasil é experimental e requer coordenadas. A disponibilidade de solo local é limitada.

## Enviar uma simulação individual

1. Abra **Simular** (Básico) ou **Formulário guiado** (Avançado).
2. Selecione a origem: **Como está hoje** ou **Última simulação**.
3. Dê um nome reconhecível, como “Com 80 vacas”.
4. Altere somente os valores da hipótese que quer testar.
5. Escolha o horizonte: 1, 2, 3, 5 ou 10 anos.
6. Clique em **Simular**.

O envio não altera o cadastro da fazenda. Para registrar uma mudança que aconteceu na propriedade, atualize a situação atual dela.

### Enviar um lote

Na aba **Simulação em lotes**, selecione as entradas e os valores que serão combinados. Confira o total de combinações antes de executar. Mais de 50 simulações pede confirmação e pode deixar o worker ocupado por um período prolongado. A lista montada é temporária; execute antes de sair da aba.

## Acompanhar e exportar rodadas

Abra **Minhas simulações** no Básico ou **Rodadas** no Avançado. A situação pode ser:

- **Na fila:** aguardando o worker; ainda pode ser cancelada.
- **Executando:** em processamento; não interrompa.
- **Concluída:** pronta para abrir o resultado.
- **Falhou:** leia o motivo antes de tentar de novo.
- **Cancelada:** interrompida antes da execução.

Uma rodada com falha de configuração tende a falhar de novo com os mesmos dados. Reexecute quando a causa for uma interrupção do worker ou outro problema transitório. Na tela avançada, uma rodada concluída pode ser exportada como CSV.

## Ler resultados

A tela apresenta leite por vaca, leite do rebanho, vacas em lactação, metano total e metano por quilo de leite. Selecione um indicador para ver sua série temporal.

- O começo da série mostra o ajuste das condições iniciais; observe também o fim do período.
- Para fazendas com rebanhos de tamanhos diferentes, prefira leite por vaca e metano por quilo de leite aos totais.
- O aviso **Vale conferir** pede que você revise os dados informados antes de interpretar o resultado.
- Confira se o ambiente usou o runner real (`cli`) ou o runner sintético (`fake`). Os números de `fake` não são projeções.

## Comparar

Em **Comparar**, marque primeiro a simulação de referência e depois as alternativas. Para isolar uma causa, compare simulações que diferem em uma variável e têm o mesmo horizonte e motor.

Também é possível comparar fazendas. A tela usa a simulação concluída mais recente de cada fazenda; fazendas sem resultado pronto ficam de fora.

## Cenários no modo Avançado

Abra **Cenários** e selecione um cenário para ver sua configuração resolvida. Confira os valores herdados e as intervenções antes de executar. Escolha o número de réplicas e o motor, se houver mais de um disponível.

Na versão atual, o formulário guiado e os dados de exemplo criam cenários; a tela de Cenários permite consultar e executar, mas não criar ou clonar manualmente.

## Sensibilidade no modo Avançado

Um estudo de sensibilidade estima quais parâmetros mais influenciam um resultado **dentro das faixas escolhidas**. Ele exige várias rodadas e não substitui uma comparação entre dois casos específicos.

1. Escolha fazenda e cenário base, de preferência já executado sem falha.
2. Escolha alvo e agregação temporal.
3. Adicione ao menos dois parâmetros numéricos e confira suas faixas.
4. Escolha o método e avalie o custo estimado em número de rodadas.
5. Crie o estudo e acompanhe as amostras na lista de Rodadas.
6. Analise quando o ensemble estiver completo. Reexecute amostras interrompidas antes de interpretar os índices.

Morris faz triagem inicial; Sobol mede contribuições e interações com custo maior. O ranking pode mudar quando as faixas mudam. Consulte **Entenda a sensibilidade** na aba Documentação antes de tirar conclusões.

## Assistente e ajuda

O assistente pode consultar dados e sugerir uma simulação. Confira as fontes listadas na resposta; uma proposta só entra na fila depois da sua confirmação em **Simular agora**.

Use a aba **Documentação** para pesquisar assuntos ou o botão **?** da tela atual para abrir sua ajuda contextual.
