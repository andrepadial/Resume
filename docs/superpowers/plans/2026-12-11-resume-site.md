# Site do currículo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicar em https://www.andrepadial.com/Resume/ um site de currículo bilíngue (PT/EN), responsivo e rápido, fiel ao CV "Padial_Resume_2027_V1".

**Architecture:** Site estático sem build. O HTML contém todo o conteúdo em inglês como texto real (para ATS e robôs); atributos `data-i18n="chave"` marcam cada texto traduzível, e `js/i18n.js` troca os textos usando `data/pt.json` e `data/en.json`. Os arquivos ficam em `public/Resume/` para que o projeto Vercel responda em `/Resume/`; o hub `andrepadial-hub` encaminha esse caminho por rewrite.

**Tech Stack:** HTML5, CSS (variáveis, grid), JavaScript ES modules, `node:test` (sem dependências) para testes, Playwright só para a verificação visual final.

**Spec:** `docs/superpowers/specs/2026-12-11-resume-site-design.md`

## Global Constraints

- Sem frameworks, sem build, sem dependências de runtime.
- Todos os caminhos de assets são relativos (`./css/...`) para funcionar em `/Resume/`.
- Telefone `+55 11 97683-8742` nunca aparece no HTML, JS ou JSON; e-mail `andre.padial@gmail.com` nunca aparece em texto literal (só codificado em base64 no JS, revelado ao clique). O PDF baixável contém ambos (aprovado pelo André).
- Nenhuma métrica fora do CV. Números permitidos no hero: 100+ sistemas, 150+ APIs, 1M+ clientes, 99%+ disponibilidade.
- Idiomas: `en` (padrão no HTML) e `pt`; escolha guardada em `localStorage` chave `lang`, com try/catch.
- Acessibilidade: contraste AA, foco visível, `prefers-reduced-motion` respeitado, menu navegável por teclado.
- Tema claro e escuro, chave `theme`, padrão segue `prefers-color-scheme`.
- Título do cargo: "Core Banking Specialist | Senior .NET Engineer | Cloud Migration & Digital Banking Transformation Lead".

## Review Focus

- JavaScript desligado ou falhando: o visitante ainda lê o CV completo em inglês.
- `localStorage` bloqueado (modo privado): troca de idioma e tema funcionam sem erro, só não persistem.
- Idioma do navegador `pt-PT`, `es` ou vazio: `pt-*` abre em PT, qualquer outro abre em EN.
- Chave presente em `en.json` e ausente em `pt.json` (ou vice-versa): o teste falha em vez de mostrar texto vazio.
- Tela de 320 px: sem rolagem horizontal; menu hambúrguer abre, fecha com Esc e ao tocar num link.

---

## File Structure

```
public/Resume/
  index.html            conteúdo EN, data-i18n, JSON-LD, meta tags
  css/styles.css        tokens, layout, temas, componentes
  js/i18n.js            idioma: escolha inicial, aplicação dos textos
  js/main.js            menu, tema, contadores, expandir cargos, contato
  js/contact.js         revelar e-mail
  data/en.json  data/pt.json
  assets/img/andre.webp, assets/img/andre.jpg
  assets/cv/Padial_Resume_2027_V1.pdf
  assets/flags/br.svg, assets/flags/us.svg
tests/*.test.mjs
vercel.json
package.json            só scripts de teste
```

### Task 1: Esqueleto, conteúdo e paridade de idiomas

**Files:**
- Create: `package.json`, `public/Resume/index.html`, `public/Resume/data/en.json`, `public/Resume/data/pt.json`, `tests/content.test.mjs`

**Interfaces:**
- Produces: formato dos JSONs `{ "chave.plana": "texto" }`; todo elemento traduzível no HTML tem `data-i18n="chave.plana"` e o texto EN idêntico a `en.json`.

- [ ] **Step 1: Write the failing test** em `tests/content.test.mjs` (`node --test tests/`): `en e pt têm exatamente as mesmas chaves`; `nenhum valor vazio`; `todo data-i18n do HTML existe em en.json e o texto do elemento é igual ao valor EN`; `nenhum arquivo em public/Resume contém "97683"`.
- [ ] **Step 2: Run** `node --test tests/` — Expected: FAIL (arquivos inexistentes).
- [ ] **Step 3: Escrever `index.html` com todas as seções do design (topo, hero, destaques, 7 cargos, skills, formação, certificações, idiomas, contato) em EN; extrair as chaves para `en.json`; escrever `pt.json` traduzindo do CV (siglas e termos regulatórios como Resolução 4966, PIX, DDA mantidos).** O parser do teste lê o HTML com regex simples sobre `data-i18n="..."`.
- [ ] **Step 4: Run** `node --test tests/` — Expected: PASS.
- [ ] **Step 5: Commit** `feat: conteúdo bilíngue do currículo`.

### Task 2: Módulo de idioma

**Files:**
- Create: `public/Resume/js/i18n.js`, `tests/i18n.test.mjs`

**Interfaces:**
- Produces: `export function pickInitialLang(stored: string|null, navigatorLang: string|undefined): 'pt'|'en'` (stored válido vence; senão `pt*` → pt; senão en); `export async function setLang(lang: 'pt'|'en', root?: Document): Promise<void>` (busca `./data/<lang>.json`, troca `textContent` dos `[data-i18n]`, atualiza `document.documentElement.lang`, atributos `[data-i18n-aria]`, e grava `localStorage.lang` em try/catch).

- [ ] **Step 1: Write the failing test**: `pickInitialLang('en','pt-BR') === 'en'`; `pickInitialLang(null,'pt-PT') === 'pt'`; `pickInitialLang(null,'es') === 'en'`; `pickInitialLang('xx',undefined) === 'en'`.
- [ ] **Step 2: Run** `node --test tests/i18n.test.mjs` — Expected: FAIL.
- [ ] **Step 3: Implement** `pickInitialLang` e `setLang` conforme a interface.
- [ ] **Step 4: Run** — Expected: PASS.
- [ ] **Step 5: Commit** `feat: módulo de idioma`.

### Task 3: Layout, tema e menu hambúrguer

**Files:**
- Create: `public/Resume/css/styles.css`, `public/Resume/js/main.js`, `public/Resume/assets/flags/br.svg`, `public/Resume/assets/flags/us.svg`
- Modify: `public/Resume/index.html` (links de CSS/JS, topo fixo, botões de idioma/tema)

**Interfaces:**
- Consumes: `setLang`, `pickInitialLang` de `./js/i18n.js`.
- Produces: `main.js` inicializa idioma, tema (`data-theme` no `<html>`), menu (`aria-expanded` no botão `#menu-toggle`, fecha com Esc e ao clicar num link).

- [ ] **Step 1: Write the failing test** em `tests/layout.test.mjs`: o HTML tem `#menu-toggle` com `aria-controls`, `<meta name="viewport">`, `<html lang>`, botões `[data-lang="pt"]` e `[data-lang="en"]`, links com `href="./css/..."` relativos (nenhum `href="/` ou `src="/`).
- [ ] **Step 2: Run** — Expected: FAIL.
- [ ] **Step 3: Implement** CSS mobile-first (breakpoint 768 px), paleta com variáveis para claro/escuro (acento azul-petróleo), tipografia do sistema, e `main.js`.
- [ ] **Step 4: Run** — Expected: PASS.
- [ ] **Step 5: Verificar no navegador** a 320 px e 1280 px: sem rolagem horizontal, menu abre e fecha por toque, teclado e Esc.
- [ ] **Step 6: Commit** `feat: layout, tema e menu`.

### Task 4: Hero, contadores, linha do tempo e skills

**Files:**
- Modify: `public/Resume/index.html`, `public/Resume/css/styles.css`, `public/Resume/js/main.js`
- Create: `public/Resume/assets/img/andre.webp`, `public/Resume/assets/img/andre.jpg`
- Test: `tests/layout.test.mjs`

**Interfaces:**
- Produces: `export function formatCounter(target: number, suffix: string, progress: number): string` em `main.js` (progress 0 a 1; em 1 retorna `target+suffix`); cargos como `<details>` com `<summary>`, abertos por padrão os dois mais recentes.

- [ ] **Step 1: Write the failing test**: `formatCounter(100,'+',1) === '100+'`; `formatCounter(150,'+',0.5) === '75+'`; o HTML tem 7 `<details class="job">`; os 4 contadores têm `data-target` 100, 150, 1, 99.
- [ ] **Step 2: Run** — Expected: FAIL.
- [ ] **Step 3: Implement**; gerar `andre.webp` (quadrado 600×600, qualidade ~80) e `andre.jpg` a partir da foto enviada no chat (`/mnt/user-data/uploads/382b3a54-image.png`) com Pillow, e usar `<picture>` com `alt` e `width/height`. Contadores com `IntersectionObserver`; com `prefers-reduced-motion` mostram o valor final.
- [ ] **Step 4: Run** — Expected: PASS.
- [ ] **Step 5: Commit** `feat: hero, contadores e experiência`.

### Task 5: Contato protegido e PDF

**Files:**
- Create: `public/Resume/js/contact.js`, `public/Resume/assets/cv/Padial_Resume_2027_V1.pdf`, `tests/privacy.test.mjs`
- Modify: `public/Resume/index.html`

**Interfaces:**
- Produces: `export function decodeEmail(b64: string): string`; botão `#reveal-email` que, ao clique, troca por um link `mailto:`; link do LinkedIn `https://www.linkedin.com/in/andré-padial-1507a312` (URL exatamente como no CV, com `é` codificado como `%C3%A9` no `href`).

- [ ] **Step 1: Write the failing test**: `decodeEmail(btoa('a@b.c')) === 'a@b.c'`; nenhum arquivo de `public/Resume` (exceto o PDF) contém `andre.padial@gmail.com` nem `97683`; o botão tem `data-e` com base64 que decodifica para `andre.padial@gmail.com`.
- [ ] **Step 2: Run** — Expected: FAIL.
- [ ] **Step 3: Implement** `contact.js`; copiar o PDF de `/mnt/user-data/uploads/fb3130e5-Padial_Resume_2027_V1.pdf`; botão de download com atributo `download`.
- [ ] **Step 4: Run** — Expected: PASS.
- [ ] **Step 5: Commit** `feat: contato protegido e download do CV`.

### Task 6: SEO, dados estruturados e verificação visual

**Files:**
- Modify: `public/Resume/index.html`
- Create: `tests/seo.test.mjs`

- [ ] **Step 1: Write the failing test**: o HTML tem `<title>` com "André Padial", `meta description` (até 160 caracteres), `link rel="canonical"` = `https://www.andrepadial.com/Resume/`, tags Open Graph, e um `<script type="application/ld+json">` que faz `JSON.parse` e tem `@type: "Person"`, sem `telephone` e sem `email`.
- [ ] **Step 2: Run** — Expected: FAIL.
- [ ] **Step 3: Implement** metas e JSON-LD (nome, cargo atual, ASA, `sameAs` LinkedIn).
- [ ] **Step 4: Run `node --test tests/`** — Expected: todos PASS.
- [ ] **Step 5: Verificação visual** com Playwright: screenshots a 375 px e 1280 px, em PT e EN, claro e escuro; sem erros no console; sem rolagem horizontal. Mostrar as imagens ao André.
- [ ] **Step 6: Commit** `feat: SEO e dados estruturados`.

### Task 7: Deploy e rewrite no hub (exige aprovação do André)

**Files:**
- Create: `vercel.json` (`{"outputDirectory":"public","cleanUrls":false}`)
- Modify: repositório do `andrepadial-hub` (o `vercel.json` ou `next.config` dele, depois de lido)

- [ ] **Step 1: Push do `master`** de `andrepadial/Resume` e criar o projeto Vercel `resume` ligado ao repositório (`create_git_project` ou o painel); confirmar que `https://<projeto>.vercel.app/Resume/` abre.
- [ ] **Step 2: Ler** o código do `andrepadial-hub` e mostrar ao André o diff proposto: rewrite de `/Resume` e `/Resume/:path*` para `https://<projeto>.vercel.app/Resume/:path*`. **Não alterar o hub sem o "sim" explícito.**
- [ ] **Step 3: Após o "sim", aplicar o rewrite**, esperar o deploy e verificar `https://www.andrepadial.com/Resume/` (HTTP 200, CSS, JS, JSON e PDF carregando) e que as páginas antigas do hub continuam respondendo.
- [ ] **Step 4: Commit** `chore: configuração de deploy`.

## Desvio em relação ao design
O design dizia "basePath `/Resume`". Para um site estático, o equivalente é servir os arquivos de `public/Resume/`; o resultado na URL é o mesmo e dispensa configuração de framework.
