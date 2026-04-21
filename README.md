# Guia Midnight

Site estático de guias para iniciantes em World of Warcraft: Midnight (Season 1).
Construído com **Astro + Tailwind + Framer Motion + MDX + Pagefind**, publicado em **S3 + CloudFront**.

---

## Stack

| Tecnologia | Função |
|---|---|
| Astro 4 | Framework estático (HTML puro, ilhas React onde necessário) |
| Tailwind CSS | Design system com paleta Midnight customizada |
| Framer Motion | Animações de entrada (`FadeIn`) e hover (`HoverCard`) |
| MDX + content collections | Guias versionados em Markdown, schema Zod |
| Pagefind | Busca client-side indexada no build (~40KB gzip) |
| i18n nativo Astro | PT-BR default + EN preparado |
| reading-time | Tempo de leitura calculado automaticamente via remark |

---

## Desenvolvimento local

**Pré-requisito:** Node.js 24 LTS + pnpm 9.

```sh
# instalar pnpm (uma vez, se não tiver)
npm install -g pnpm

# instalar dependências
pnpm install

# dev server (hot reload)
pnpm dev        # http://localhost:4321

# build completo (Astro + Pagefind)
pnpm build

# preview do build estático
pnpm preview
```

---

## Estrutura do projeto

```
wow-guia/
├── .claude/CLAUDE.md          # ← Instruções para agents (leia antes de editar)
├── astro.config.mjs           # Integrações, i18n, remark plugins
├── tailwind.config.mjs        # Paleta Midnight, fontes, glows, animações
├── public/
│   ├── favicon.svg
│   ├── og-default.png         # OG image padrão (1200×630) — substitua pelo real
│   └── robots.txt
├── src/
│   ├── content/
│   │   ├── config.ts          # Schema Zod das collections
│   │   └── guides/
│   │       ├── pt/            # Guias PT-BR (fonte principal)
│   │       └── en/            # Espelhos EN (draft:true enquanto não traduzido)
│   ├── components/
│   │   ├── Callout.astro      # Caixas info/warning/tip/lore
│   │   ├── GuideCard.astro    # Card de guia com hover animado
│   │   ├── Header.astro       # Navegação sticky com blur
│   │   ├── Footer.astro
│   │   ├── LanguageSwitcher.astro
│   │   ├── WowIcon.astro      # Ícone via CDN Wowhead
│   │   └── motion/
│   │       ├── FadeIn.tsx     # Animação de entrada (ilha React)
│   │       └── HoverCard.tsx  # Hover com spring (ilha React)
│   ├── layouts/
│   │   ├── BaseLayout.astro   # Shell HTML + SEO completo (OG, JSON-LD, canonical)
│   │   └── GuideLayout.astro  # Layout de guia com TOC lateral + Article schema
│   ├── pages/
│   │   ├── index.astro        # Redirect automático por idioma do browser
│   │   ├── sitemap.xml.ts     # Sitemap gerado dinamicamente das collections
│   │   ├── 404.astro          # Página 404 temática
│   │   ├── pt/                # Rotas PT (home, guias/[slug], buscar)
│   │   └── en/                # Rotas EN (home, guides/[slug], search)
│   ├── plugins/
│   │   └── remarkReadingTime.mjs  # Injeta readingTime no frontmatter via remark
│   ├── i18n/
│   │   ├── pt.json / en.json  # Strings de UI
│   │   └── ui.ts              # Helper t(), getLangFromUrl()
│   └── styles/
│       └── global.css         # Base, prose-arcane, classes utilitárias
└── .github/workflows/deploy.yml  # CI/CD: build + sync S3 + invalidar CloudFront
```

---

## Adicionar um guia novo

> Veja as instruções detalhadas em [`.claude/CLAUDE.md`](.claude/CLAUDE.md).

Resumo rápido:

1. Crie `src/content/guides/pt/<slug>.mdx` com frontmatter completo.
2. Use `<Callout>` e `<WowIcon>` livremente no corpo MDX.
3. Crie espelho EN em `src/content/guides/en/<slug>.mdx` com `draft: true`.
4. Rode `pnpm build` para confirmar.

### Frontmatter mínimo

```yaml
---
title: Título do Guia
description: Resumo de 120-160 caracteres para SEO.
icon: slug_do_wowhead
category: economia        # economia | pve | progressao | profissoes | social
difficulty: iniciante     # iniciante | intermediario
order: 50
updated: 2026-04-21
---
```

---

## SEO

O site gera automaticamente:

| Feature | Como funciona |
|---|---|
| `<title>` e `<meta description>` | Frontmatter `title` + `description` |
| Open Graph (Facebook/Discord/X) | `BaseLayout.astro` via prop `ogImage` |
| Twitter Card | Gerado junto ao OG |
| JSON-LD (Article schema) | `GuideLayout.astro` — automático em todos os guias |
| Canonical URL | Derivado do `site` em `astro.config.mjs` + pathname |
| Sitemap | `src/pages/sitemap.xml.ts` — gerado das collections |
| robots.txt | `public/robots.txt` |
| Reading time | `src/plugins/remarkReadingTime.mjs` — automático no build |

### Trocar o domínio

Edite a constante `SITE` em **três** arquivos:
- `astro.config.mjs` → campo `site`
- `src/pages/sitemap.xml.ts` → constante `SITE`
- `public/robots.txt` → linha `Sitemap:`

E atualize `src/layouts/BaseLayout.astro` e `src/layouts/GuideLayout.astro` → constante `SITE`.

### OG image padrão

Coloque um arquivo `public/og-default.png` de **1200×630px** com o visual do site.
Atualmente é um placeholder — **substitua antes de publicar**.

---

## Deploy (S3 + CloudFront + Route53)

### Setup único da infra (fazer uma vez)

1. **Bucket S3** privado (`wow-guia-midnight`) sem static website hosting.
2. **CloudFront** com Origin Access Control (OAC) apontando para o bucket.
   - Default root object: `index.html`
   - Custom error: código `404` → `/404.html`
   - Certificado ACM em `us-east-1`
3. **Role IAM** para deploy via OIDC do GitHub Actions. Policy mínima:
   - `s3:PutObject`, `s3:DeleteObject`, `s3:ListBucket` no bucket
   - `cloudfront:CreateInvalidation` na distribution
4. **Route53** → registro A/ALIAS apontando para o CloudFront.

### Variáveis no repositório GitHub

| Tipo | Nome | Valor |
|---|---|---|
| Secret | `AWS_DEPLOY_ROLE_ARN` | ARN da role IAM |
| Variable | `CLOUDFRONT_DISTRIBUTION_ID` | ID da distribution |

Push em `main` dispara `.github/workflows/deploy.yml` automaticamente.

### Estratégia de cache

| Arquivos | Cache-Control |
|---|---|
| `_astro/*` (JS/CSS com hash) | `max-age=31536000, immutable` |
| `*.html`, `pagefind-entry.json` | `max-age=0, must-revalidate` |
| `sitemap.xml`, `robots.txt` | `max-age=0, must-revalidate` |

---

## Guias disponíveis (v1)

| Slug | Categoria | Status |
|---|---|---|
| primeiros-passos | Progressão | ✅ PT |
| moedas | Economia | ✅ PT |
| brasoes | Progressão | ✅ PT |
| casa-de-leilao | Economia | ✅ PT |
| vinculo-de-itens | Economia | ✅ PT |
| profissoes | Profissões | ✅ PT |
| pedidos-de-criacao | Profissões | ✅ PT |
| eventos-semanais | PvE | ✅ PT |
| miticas-plus | PvE | ✅ PT |
| raides | PvE | ✅ PT |
| renome | Social | ✅ PT |

Tradução EN: estrutura criada com `draft: true`, conteúdo para v2.

---

## Acessibilidade

- `prefers-reduced-motion`: respeitado via `useReducedMotion()` em todos os componentes de animação.
- Atributos `aria-hidden` em elementos decorativos.
- Elemento `<time datetime="...">` nas datas de atualização dos guias.
- Meta Lighthouse ≥ 95 em Performance / Accessibility / SEO / Best Practices.

---

## Aviso legal

Projeto de fã, sem vínculo com a Blizzard Entertainment.
World of Warcraft é marca registrada da Blizzard Entertainment, Inc.
