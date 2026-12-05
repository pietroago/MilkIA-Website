const pages = [
  { file: 'README.md', title: 'Visão geral', icon: '🏠', desc: 'Conheça o MILKIA e comece por aqui.' },
  { file: 'instalacao.md', title: 'Como instalar', icon: '⚙️', desc: 'Prepare o ambiente local com Docker ou instalação nativa.' },
  { file: 'uso.md', title: 'Como usar', icon: '🐄', desc: 'Cadastre fazendas, rode cenários e leia resultados.' },
  { file: 'arquitetura.md', title: 'Arquitetura e fluxo de dados', icon: '🏗️', desc: 'Acompanhe uma rodada do front ao resultado analítico.' },
  { file: 'rufas.md', title: 'Integração com o RuFaS', icon: '🌱', desc: 'Entenda a relação com o modelo científico.' },
  { file: 'validacao.md', title: 'Validação e desempenho', icon: '📊', desc: 'Veja a massa sintética, medições e limites.' },
];

const nav = document.getElementById('nav');
const content = document.getElementById('content');
const searchOverlay = document.getElementById('searchOverlay');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
let currentPage = pages[0];
let searchIndex = [];

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function renderInline(value) {
  return escapeHtml(value)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, label, url) => {
      if (url.endsWith('.md')) {
        const target = url.split('#')[0];
        const page = pages.find((item) => item.file === target);
        return `<a href="#/${page ? page.file : target}">${label}</a>`;
      }
      return `<a href="${url}" target="_blank" rel="noreferrer">${label}</a>`;
    })
    .replace(/&lt;(https?:\/\/[^&]+)&gt;/g, '<a href="$1" target="_blank" rel="noreferrer">$1</a>');
}

function renderMarkdown(markdown) {
  const lines = markdown.split(/\r?\n/);
  let output = '';
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }

    if (/^ {0,3}```/.test(line)) {
      const indent = line.match(/^ */)[0].length;
      const language = line.trim().slice(3).trim() || 'code';
      const code = [];
      index += 1;
      while (index < lines.length && !/^ {0,3}```/.test(lines[index])) {
        code.push(lines[index].replace(new RegExp(`^ {0,${indent}}`), ''));
        index += 1;
      }
      if (index < lines.length) index += 1;
      output += `<div class="code-block"><div class="code-head"><span><i></i> 💻 ${escapeHtml(language.toUpperCase())}</span><button class="copy-code" type="button" aria-label="Copiar código">Copiar <b>⧉</b></button></div><pre><code>${escapeHtml(code.join('\n'))}</code></pre></div>`;
      continue;
    }

    if (/^\|/.test(line)) {
      const rows = [];
      while (index < lines.length && /^\|/.test(lines[index])) rows.push(lines[index++]);
      const tableRows = rows.filter((row) => !/^\|[\s:|-]+\|$/.test(row));
      if (tableRows.length) {
        const cells = (row) => row.split('|').slice(1, -1).map((cell) => cell.trim());
        output += `<table><thead><tr>${cells(tableRows[0]).map((cell) => `<th>${renderInline(cell)}</th>`).join('')}</tr></thead><tbody>${tableRows.slice(1).map((row) => `<tr>${cells(row).map((cell) => `<td>${renderInline(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      }
      continue;
    }

    if (/^#{1,3} /.test(line)) {
      const level = line.match(/^#+/)[0].length;
      output += `<h${level}>${renderInline(line.slice(level + 1))}</h${level}>`;
      index += 1;
      continue;
    }

    if (/^> ?/.test(line)) {
      const quote = [];
      while (index < lines.length && /^> ?/.test(lines[index])) quote.push(lines[index++].replace(/^> ?/, ''));
      output += `<blockquote>${quote.map((item) => `<p>${renderInline(item)}</p>`).join('')}</blockquote>`;
      continue;
    }

    if (/^(- |\* |\d+\. )/.test(line)) {
      const ordered = /^\d+\./.test(line);
      const tag = ordered ? 'ol' : 'ul';
      const items = [];
      while (index < lines.length && (/^(- |\* |\d+\. )/.test(lines[index]) || (!lines[index].trim() && index + 1 < lines.length && /^(- |\* |\d+\. )/.test(lines[index + 1])))) {
        if (!lines[index].trim()) {
          index += 1;
          continue;
        }
        items.push(lines[index++].replace(/^(?:- |\* |\d+\. )/, ''));
      }
      output += `<${tag}>${items.map((item) => `<li>${renderInline(item)}</li>`).join('')}</${tag}>`;
      continue;
    }

    if (/^---+$/.test(line)) {
      output += '<hr>';
      index += 1;
      continue;
    }

    const paragraph = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() && !/^(#{1,3} |```|\||> |(- |\* |\d+\. )|---+$)/.test(lines[index])) {
      paragraph.push(lines[index++]);
    }
    output += `<p>${paragraph.map(renderInline).join(' ')}</p>`;
  }

  return output;
}

function renderInstallation(markdown) {
  const intro = [];
  const sections = {};
  let sectionName = null;

  for (const line of markdown.split(/\r?\n/)) {
    const heading = line.match(/^## (.+)$/);
    if (heading) {
      sectionName = heading[1];
      sections[sectionName] = [];
    } else if (sectionName) {
      sections[sectionName].push(line);
    } else {
      intro.push(line);
    }
  }

  const section = (name) => sections[name] ? `## ${name}\n${sections[name].join('\n')}` : '';
  const native = ['Requisitos para instalação nativa', 'Instalação nativa no Windows', 'Instalação nativa no Linux'].map(section).join('\n\n');
  const docker = [section('Docker Compose'), section('Parar e preservar dados')].join('\n\n');
  const common = section('Verificações e solução de problemas');

  return `${renderMarkdown(intro.join('\n'))}<h2>Escolha um método</h2><label class="method-select-label" for="install-method">Método de instalação</label><div class="method-select-wrap"><select id="install-method" aria-label="Escolha o método de instalação"><option value="docker">Docker Compose</option><option value="native">Instalação nativa</option></select><span aria-hidden="true">⌄</span></div>${renderMarkdown(sections['Escolha um método'].join('\n'))}<section class="method-panel" data-method="docker">${renderMarkdown(docker)}</section><section class="method-panel" data-method="native" hidden>${renderMarkdown(native)}</section>${renderMarkdown(common)}`;
}

function renderHome(markdown) {
  const cards = pages.slice(1, 5).map((page, index) => `<a class="doc-card" href="#/${page.file}"><span class="card-icon">${['⚙️', '🐄', '🏗️', '🌱'][index]}</span><b>${page.title} <span>→</span></b><small>${page.desc}</small></a>`).join('');
  const contentMarkdown = markdown
    .replace(/^# .+\n?/, '')
    .replace(/## Comece por aqui[\s\S]*?(?=## Para quem é esta documentação)/, '');

  return `<span class="hero-kicker">SIMULAÇÃO DE CENÁRIOS · ANALYTICS</span><h1>MILKIA</h1><p class="lede">Simule cenários de produção leiteira. Entenda os resultados. Explore o que realmente influencia cada indicador.</p><div class="hero"><h2>Uma plataforma para aprender com cenários</h2><p>O MILKIA conecta produtores, pesquisadores e o modelo RuFaS em um fluxo transparente de simulação e análise de sensibilidade.</p></div><div class="cards">${cards}</div>${renderMarkdown(contentMarkdown)}`;
}

function buildNavigation() {
  nav.innerHTML = pages.map((page) => `<a class="nav-link" data-file="${page.file}" href="#/${page.file}"><span class="nav-icon">${page.icon}</span>${page.title}</a>`).join('');
}

function pageNavigation() {
  const index = pages.indexOf(currentPage);
  const previous = pages[index - 1];
  const next = pages[index + 1];
  return `<div class="cards page-nav">${previous ? `<a class="doc-card" href="#/${previous.file}"><small>← ANTERIOR</small><b>${previous.title}</b></a>` : ''}${next ? `<a class="doc-card" href="#/${next.file}"><small>PRÓXIMA →</small><b>${next.title}</b></a>` : ''}</div>`;
}

function buildTableOfContents() {
  const headings = [...content.querySelectorAll('h2, h3')];
  const tableOfContents = document.getElementById('toc');
  tableOfContents.innerHTML = headings.map((heading, index) => {
    const id = `sec-${index}`;
    heading.id = id;
    return `<a href="#${id}" class="${heading.tagName === 'H3' ? 'sub' : ''}">${heading.textContent}</a>`;
  }).join('');
}

async function loadPage(file) {
  currentPage = pages.find((page) => page.file === file) || pages[0];
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.file === currentPage.file);
  });
  document.getElementById('crumb').textContent = currentPage.title;
  document.title = `${currentPage.title} — MILKIA Docs`;

  try {
    const response = await fetch(currentPage.file);
    if (!response.ok) throw new Error('Page load failed');
    const markdown = await response.text();
    content.innerHTML = currentPage === pages[0]
      ? renderHome(markdown)
      : currentPage.file === 'instalacao.md'
        ? renderInstallation(markdown)
        : renderMarkdown(markdown);
    if (currentPage !== pages[0]) content.insertAdjacentHTML('beforeend', pageNavigation());
  } catch {
    content.innerHTML = `<h1>${currentPage.title}</h1><p>Não foi possível carregar esta página. Sirva este diretório por HTTP para abrir a documentação.</p>`;
  }

  buildTableOfContents();
  document.getElementById('sidebar').classList.remove('open');
  window.scrollTo(0, 0);
}

function route() {
  let file = location.hash.replace(/^#\/?/, '') || 'README.md';
  if (file.startsWith('sec-')) return;
  if (!pages.some((page) => page.file === file)) {
    history.replaceState(null, '', `${location.pathname}${location.search}#/README.md`);
    file = 'README.md';
  }
  loadPage(file);
}

function showSearchResults(query) {
  if (!query) {
    searchResults.innerHTML = '<p class="search-hint">Pesquise por instalação, sensibilidade, resultados...</p>';
    return;
  }

  const term = query.toLocaleLowerCase('pt-BR');
  const matches = searchIndex.filter((item) => (
    `${item.page.title} ${item.page.desc} ${item.text}`.toLocaleLowerCase('pt-BR').includes(term)
  )).slice(0, 7);

  searchResults.innerHTML = matches.length
    ? matches.map((item) => {
      const position = item.text.indexOf(term);
      const excerpt = position >= 0
        ? item.text.slice(Math.max(0, position - 45), position + 95).replace(/[#*|`]/g, ' ').trim()
        : item.page.desc;
      return `<a class="result-item" href="#/${item.page.file}"><b>${item.page.title}</b><small>${excerpt}…</small></a>`;
    }).join('')
    : '<p class="search-hint">Nenhuma página encontrada.</p>';
}

function openSearch() {
  searchOverlay.classList.add('open');
  searchOverlay.setAttribute('aria-hidden', 'false');
  searchInput.value = '';
  showSearchResults('');
  searchInput.focus();
}

function closeSearch() {
  searchOverlay.classList.remove('open');
  searchOverlay.setAttribute('aria-hidden', 'true');
}

function copyFallback(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  textarea.remove();
  return copied;
}

function showCopyState(button, copied) {
  button.innerHTML = copied ? 'Copiado <b>✓</b>' : 'Falhou <b>⌘C</b>';
  window.setTimeout(() => {
    button.innerHTML = 'Copiar <b>⧉</b>';
  }, 1600);
}

buildNavigation();
window.addEventListener('hashchange', route);
route();

Promise.all(pages.map(async (page) => {
  try {
    const response = await fetch(page.file);
    return { page, text: response.ok ? await response.text() : '' };
  } catch {
    return { page, text: '' };
  }
})).then((items) => {
  searchIndex = items.map((item) => ({
    page: item.page,
    text: item.text.toLocaleLowerCase('pt-BR'),
  }));
  if (searchInput.value) showSearchResults(searchInput.value);
});

document.getElementById('searchTrigger').addEventListener('click', openSearch);
searchOverlay.addEventListener('click', (event) => {
  if (event.target === searchOverlay) closeSearch();
});
searchInput.addEventListener('input', () => showSearchResults(searchInput.value));
document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openSearch();
  }
  if (event.key === 'Escape') closeSearch();
});

content.addEventListener('change', (event) => {
  if (event.target.id !== 'install-method') return;
  content.querySelectorAll('[data-method]').forEach((panel) => {
    panel.hidden = panel.dataset.method !== event.target.value;
  });
  buildTableOfContents();
});

document.getElementById('menuToggle').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

content.addEventListener('click', async (event) => {
  const button = event.target.closest('.copy-code');
  if (!button) return;

  const code = button.closest('.code-block').querySelector('pre code').textContent;
  let copied = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(code);
      copied = true;
    }
  } catch {
    copied = false;
  }
  if (!copied) copied = copyFallback(code);
  showCopyState(button, copied);
});
