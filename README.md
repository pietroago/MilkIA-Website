# MilkIA-Website

Site estático da documentação do MILKIA, publicado no GitHub Pages. O app usa HTML, CSS, JavaScript e Markdown, sem etapa de build.

## Publicação

O workflow em `.github/workflows/pages.yml` publica automaticamente a raiz deste repositório sempre que há push para `main`.

1. Confirme que o repositório `pietroago/MilkIA-Website` existe no GitHub.
2. Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions**.
3. Envie a branch `main`:

```bash
git push -u origin main
```

Depois da primeira execução bem-sucedida do workflow, o site fica em `https://pietroago.github.io/MilkIA-Website/`. Os arquivos e links do app são relativos, então funcionam no caminho-base de um projeto GitHub Pages.

## Prévia local

```bash
python3 -m http.server 8081
```

Abra <http://localhost:8081>. Para editar o conteúdo, altere os arquivos Markdown desta pasta; para editar o visual, use `style.css`, `app.js` e `index.html`.

## Conteúdo

O sumário do site fica em `SUMMARY.md`. O app carrega diretamente os arquivos `README.md`, `instalacao.md`, `uso.md`, `arquitetura.md`, `rufas.md` e `validacao.md`.
