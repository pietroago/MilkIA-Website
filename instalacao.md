# Como instalar

Este guia prepara um ambiente de desenvolvimento local. Para produção, use o procedimento de implantação da equipe. Os comandos Docker são executados na pasta `milkia_engine`.

## Escolha um método

Selecione o método de instalação para ver os passos correspondentes. O Docker Compose prepara a pilha em containers; a instalação nativa configura cada serviço na máquina.

O engine e o front devem ficar lado a lado:

```text
milkia/
├── milkia_engine/
└── milkia_front/
```

## Requisitos para instalação nativa

| Programa | Versão indicada no projeto |
|---|---|
| Git | Qualquer versão compatível |
| Python | 3.12 ou 3.13 |
| Poetry | 1.8 ou superior |
| PostgreSQL | 17 |
| Flutter | 3.32.8 |


## Docker Compose

Com Docker, não é necessário instalar Python, Poetry, PostgreSQL e Flutter individualmente para executar a pilha. É necessário ter Docker Engine e o comando `docker compose`.

1. Vá para `milkia_engine` e crie a configuração local:

   ```bash
   cp .env.example .env
   ```

2. Construa e inicie os serviços:

   ```bash
   docker compose up -d --build
   ```

3. Prepare as tabelas e dados iniciais:

   ```bash
   docker compose exec milkia_api alembic upgrade head
   docker compose exec milkia_api python seed.py
   ```

4. Acesse:

   - Aplicação web: <http://localhost:8080>
   - API e documentação Swagger: <http://localhost:8000/docs>

O Compose usa TimescaleDB baseado em PostgreSQL 16 dentro do container. O worker usa RuFaS v1.0.3 incluído na imagem. A porta do banco publicada no host é 5439.

### Conta local inicial

O seed cria `admin@milkia.local` com senha `milkia2026`. O banco de desenvolvimento usa a senha `1234`. Não use essas credenciais em produção. Se alterar a senha do banco, mantenha `docker-compose.yml` e o `.env` do engine consistentes.

## Instalação nativa no Windows

Instale os requisitos da tabela acima. No PowerShell, a partir de `milkia_engine`, confira os requisitos e execute o instalador:

```powershell
.\instalar.ps1 -Conferir
.\instalar.ps1
```

O script configura o engine, instala dependências, prepara o RuFaS v1.0.3, aplica migrations, cria o usuário local e prepara o front. Depois, inicie os serviços:

```powershell
.\dev.ps1
```

O front fica em <http://localhost:5173> e a API em <http://localhost:8000/docs>. Cada serviço abre em uma janela separada.

```powershell
.\dev.ps1 -Status
.\dev.ps1 -Stop
```

O instalador também aceita `-SemRufas` para não instalar o modelo e usar dados sintéticos; essa opção serve para desenvolvimento, não para produção científica.

## Instalação nativa no Linux

Na pasta `milkia_engine`, verifique os pré-requisitos e instale:

```bash
./instalar.sh --conferir
./instalar.sh
```

Depois, inicie os processos:

```bash
./dev.sh
```

Use estes comandos para conferir o estado e parar os processos:

```bash
./dev.sh --status
./dev.sh --stop
```

Para instalar sem o modelo real e configurar o runner sintético:

```bash
./instalar.sh --sem-rufas
```

Nesse modo, os números são artificiais. Não os use para pesquisa nem tomada de decisão.

## Parar e preservar dados

Para parar Docker sem apagar banco e resultados:

```bash
docker compose down
```

`docker compose down -v` também remove os volumes persistentes; use somente se a intenção for apagar os dados locais.

## Verificações e solução de problemas

- Se `/docs` não abrir, confira se `milkia_api` está ativo: `docker compose ps` e `docker compose logs -f milkia_api`.
- Se uma rodada ficar na fila, verifique o worker: `docker compose logs -f milkia_worker`.
- Se houver falha de conexão com o banco, aguarde o health check e confira as credenciais.
- Se a rodada terminar sem dados, verifique os logs e se o RuFaS produziu CSVs; um código de saída zero não garante uma saída válida.
- Se a API mostrar respostas vazias após o processamento, confirme que API e worker usam o mesmo diretório `DATA_ROOT`.
- Confira o modo do runner: `fake` é sintético; `cli` chama o RuFaS.
