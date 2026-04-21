# Guia Midnight — Instruções para Agents

Este arquivo contém instruções que todo agent deve seguir ao trabalhar neste projeto.
Leia este documento completo antes de fazer qualquer mudança.

---

## Visão geral do projeto

Site estático de guias para iniciantes em World of Warcraft: Midnight (Season 1).
Hospedado em S3 + CloudFront. Build via Astro 4, Tailwind CSS, Framer Motion, Pagefind, MDX.
Bilíngue: PT-BR (default) e EN (espelhado, draft).

Stack completa: ver `README.md`.

---

## Regras gerais

- **Nunca remover** animações sem verificar `prefers-reduced-motion` — todos os componentes de motion já respeitam isso via `useReducedMotion`.
- **Nunca commitar** arquivos de dist/, node_modules/, .env ou credenciais.
- **Nunca usar** o plugin `@astrojs/sitemap` — ele tem bug com Astro 4.16 + páginas de redirect. O sitemap é gerado em `src/pages/sitemap.xml.ts`.
- **Sempre rodar** `pnpm build` após mudanças para confirmar que não quebrou nada antes de encerrar.
- **Sempre atualizar** `README.md` se adicionar feature, dependência ou mudar o fluxo de deploy.

---

## Como criar um novo guia

### 1. Criar o arquivo MDX em PT

Caminho: `src/content/guides/pt/<slug>.mdx`

O slug deve ser em kebab-case, sem acentos, em português.

Frontmatter obrigatório:

```yaml
---
title: Título do Guia
description: Resumo de 1-2 linhas, direto e informativo. Aparece nos cards e no meta description.
icon: slug_do_icone_wowhead
category: economia           # economia | pve | progressao | profissoes | social
difficulty: iniciante        # iniciante | intermediario
order: 50                    # Número que define a ordem na listagem. Menor = aparece primeiro.
updated: 2026-04-21          # Data de criação ou última atualização significativa.
---
```

### 2. Escolher o ícone Wowhead

Consulte https://www.wowhead.com/ — inspecione o elemento da imagem do ícone do item/spell.
O slug é a parte final da URL, ex: `inv_misc_coin_02` (sem extensão).
Teste o ícone em: `https://wow.zamimg.com/images/wow/icons/large/<slug>.jpg`

### 3. Estrutura do conteúdo MDX

```mdx
import Callout from '@/components/Callout.astro';
import WowIcon from '@/components/WowIcon.astro';

Parágrafo de introdução sem heading — explica o tema em 2-3 linhas.

## Seção principal (h2 aparece no TOC)

Conteúdo...

### Subseção (h3 aparece no TOC com indentação)

Conteúdo...

<Callout type="tip" title="Dica">
Texto da callout.
</Callout>
```

### 4. Componentes disponíveis no MDX

**`<Callout type="..." title="...">`**
- `type`: `info` (roxo) | `warning` (dourado) | `tip` (verde) | `lore` (vazio profundo)
- `title`: opcional. Se omitido, só o ícone e o corpo aparecem.

**`<WowIcon icon="slug" size={40} alt="descrição">`**
- `size`: padrão 40. Use 48 ou 64 para destaque.
- `alt`: descreva o ícone para acessibilidade.

**Tabelas markdown** são estilizadas automaticamente via `prose-arcane`.

### 5. Boas práticas de conteúdo

- Escreva para **iniciante absoluto**: sem jargão não explicado.
- Máximo de **4 h2** por guia — mais que isso, considere dividir.
- Sempre termine com uma `<Callout type="info">` se o guia ainda estiver incompleto.
- Links internos usam caminho absoluto: `/pt/guias/<slug>/` (PT) ou `/en/guides/<slug>/` (EN).
- Nunca referencie patches ou datas específicas de hotfix — o conteúdo deve ser evergreen.

### 6. Criar o espelho EN

Caminho: `src/content/guides/en/<mesmo-slug>.mdx`

Se ainda não traduzido, crie com `draft: true` e conteúdo mínimo:

```mdx
---
title: [English title here]
description: [English description here]
icon: <mesmo slug do PT>
category: <mesma categoria>
difficulty: <mesma dificuldade>
order: <mesmo order>
updated: 2026-04-21
draft: true
---

Coming soon — English translation in progress.
```

### 7. Verificar após criar

```bash
pnpm build
# Deve listar a nova rota em "generating static routes"
# Pagefind deve indexar a nova página
```

---

## Como atualizar o SEO

### URL canônica e domínio

O domínio do site está em dois lugares — atualize **ambos** quando trocar:

1. `astro.config.mjs` → campo `site`
2. `src/pages/sitemap.xml.ts` → constante `SITE`
3. `public/robots.txt` → linha `Sitemap:`

### Open Graph image

A imagem padrão de OG está referenciada como `/og-default.png` no `BaseLayout.astro`.
Para trocar: substitua `public/og-default.png` por uma imagem 1200×630px.

Se quiser OG image por guia, adicione a prop `ogImage` ao chamar `<BaseLayout>` ou `<GuideLayout>`:

```astro
<GuideLayout ogImage="https://guia-midnight.example.com/og/moedas.png" ...>
```

### JSON-LD

O `GuideLayout` gera automaticamente um `Article` schema. Para adicionar schema extra numa página estática, use a prop `jsonLd` do `BaseLayout`:

```astro
<BaseLayout jsonLd={JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', ... })}>
```

### Sitemap

O sitemap é gerado automaticamente em `src/pages/sitemap.xml.ts` a partir das collections.
Não edite o sitemap manualmente — edite as collections.

Prioridades por categoria estão em `CATEGORY_PRIORITY` dentro do arquivo.
Ajuste se a hierarquia de conteúdo mudar.

### Meta description

A `description` do frontmatter vira o `<meta name="description">` e o `og:description`.
Mantenha entre **120 e 160 caracteres** — ideal para SEO.

### Reading time

Calculado automaticamente via remark plugin (`src/plugins/remarkReadingTime.mjs`).
Não precisa adicionar ao frontmatter — é injetado no build.

---

## Design system — regras a seguir

### Paleta de cores (não improvise outras)

| Token Tailwind | Hex | Uso |
|---|---|---|
| `midnight-bg` | `#0B0820` | Fundo da página |
| `midnight-surface` | `#161132` | Cards, painéis |
| `midnight-elevated` | `#1E1840` | Hover de surface, código inline |
| `midnight-border` | `#2A1F5C` | Bordas gerais |
| `arcane-500` | `#7B5BFF` | Acento primário, botões, links ativos |
| `arcane-300` | `#B8A5FF` | Texto de destaque, labels de categoria |
| `void-500` | `#3B2D8F` | Gradientes secundários |
| `starlight` | `#E8E2FF` | Texto principal |
| `muted` | `#9089B8` | Texto secundário, metadados |
| `gold-500` | `#E5B84B` | Destaques raros, CTAs especiais |

**Nunca use** cores Tailwind padrão (ex: `blue-500`, `purple-600`) — use sempre os tokens do tema.

### Componentes reutilizáveis

Antes de criar qualquer novo componente, verifique se já existe em `src/components/`:

- `GuideCard.astro` — card de guia com hover animado
- `Callout.astro` — caixas de destaque (info/warning/tip/lore)
- `WowIcon.astro` — ícone do Wowhead
- `Header.astro` — navegação principal
- `Footer.astro` — rodapé
- `LanguageSwitcher.astro` — troca PT/EN
- `motion/FadeIn.tsx` — animação de entrada (ilha React)
- `motion/HoverCard.tsx` — hover com spring (ilha React)

### Animações

- Use `FadeIn` com `client:visible` para elementos que entram na viewport.
- Use `FadeIn` com `client:load` apenas para elementos above-the-fold (hero).
- Use `HoverCard` para cards clicáveis — já inclui `useReducedMotion`.
- **Não instale** outras libs de animação sem aprovação — Framer Motion já está incluso.
- Delay entre cards: `delay={index * 0.05}` — não exceda 0.3s de delay.

### Classes utilitárias (usar em vez de recriar)

- `.arcane-card` — card com borda, blur, hover glow (definido em `global.css`)
- `.btn-arcane` — botão primário roxo
- `.btn-ghost` — botão secundário transparente
- `.prose-arcane` — estilização de body de texto (h2, h3, p, ul, table, code)

---

## Estrutura de arquivos — onde colocar o quê

```
src/
├── components/          # Componentes reutilizáveis (.astro) e ilhas React (.tsx)
│   └── motion/          # Somente componentes de animação React
├── content/guides/
│   ├── pt/              # Guias em PT-BR (fonte principal)
│   └── en/              # Espelhos EN (draft:true se não traduzido)
├── i18n/
│   ├── pt.json          # Strings da UI em PT
│   ├── en.json          # Strings da UI em EN
│   └── ui.ts            # Helper t(), getLangFromUrl(), paths por lang
├── layouts/
│   ├── BaseLayout.astro  # Shell HTML com SEO completo
│   └── GuideLayout.astro # Layout de guia com TOC + JSON-LD
├── pages/
│   ├── index.astro       # Redirect por idioma do browser
│   ├── sitemap.xml.ts    # Endpoint de sitemap
│   ├── 404.astro         # Página 404 temática
│   ├── pt/               # Rotas PT
│   └── en/               # Rotas EN
├── plugins/
│   └── remarkReadingTime.mjs  # Injeta readingTime no frontmatter
└── styles/
    └── global.css        # Base, tokens, prose-arcane, reduced-motion
```

---

## i18n — como adicionar strings novas

1. Adicione a chave em `src/i18n/pt.json` (sempre PT primeiro).
2. Adicione a mesma chave em `src/i18n/en.json`.
3. Use `t('chave', lang)` no componente.

**Nunca** coloque texto hardcoded em PT ou EN diretamente nos componentes `.astro` — sempre passe por `t()`.

---

## Deploy

- Push em `main` dispara `.github/workflows/deploy.yml`.
- O build gera `dist/` com HTML, assets e índice do Pagefind.
- Ativos imutáveis (`_astro/`) recebem `Cache-Control: max-age=31536000, immutable`.
- HTML e `pagefind-entry.json` recebem `max-age=0, must-revalidate`.
- CloudFront é invalidado em `/*` após cada deploy.

Para mudança de domínio, além dos três arquivos citados na seção SEO, atualize também:
- `src/layouts/GuideLayout.astro` → constante `SITE`
- `src/pages/sitemap.xml.ts` → constante `SITE`
- `src/layouts/BaseLayout.astro` → constante `SITE`

---

## Checklist ao terminar qualquer tarefa

- [ ] `pnpm build` roda sem erros
- [ ] Rotas novas aparecem em "generating static routes"
- [ ] Pagefind indexa corretamente (linha "Indexed N pages" sobe)
- [ ] Se novo guia: arquivo EN espelho criado (draft:true)
- [ ] Se nova string UI: adicionada em pt.json E en.json
- [ ] Se nova dependência: `pnpm add` usado (não editar package.json manualmente)
- [ ] README atualizado se houver mudança estrutural
