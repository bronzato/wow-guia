# Guia Midnight

Site de guias para World of Warcraft: Midnight (Season 1) — conteúdo em português (principal) e inglês, organizado em categorias (raças, classes, profissões, Midnight S1, moedas, renome, eventos e mais).

Construído com **Astro**, **Tailwind CSS**, **MDX** (content collections com schema Zod), **React** em ilhas para animações, e **Pagefind** para busca após o build.

---

## Requisitos

- Node.js 20+ (LTS recomendado)
- [pnpm](https://pnpm.io) 9+

```sh
npm install -g pnpm
pnpm install
```

---

## Comandos

| Comando | Descrição |
|---------|-----------|
| `pnpm dev` | Servidor de desenvolvimento com hot reload (http://localhost:4321) |
| `pnpm build` | Build estático + indexação do Pagefind em `dist/` |
| `pnpm preview` | Pré-visualização do build local |

---

## Estrutura (resumo)

```
src/
  content/guides/{pt,en}/   # Guias em MDX (hierarquia de pastas = URLs)
  components/                 # Callout, GuideCard, Sidebar, WowLink, etc.
  layouts/                    # BaseLayout, GuideLayout
  pages/                        # Rotas (pt, en, sitemap, 404)
  data/nav-pt.ts              # Navegação lateral (PT)
  styles/global.css
```

- Guias: adicione `src/content/guides/pt/.../nome.mdx` com o frontmatter definido em `src/content/config.ts`.
- Navegação: ao criar seções novas, atualize `src/data/nav-pt.ts` para refletir no menu lateral.
- **WowLink** (`src/components/WowLink.astro`): use em MDX para links com tooltips do Wowhead (spells, itens, classes, etc.).

Em desenvolvimento futuro, integrações com APIs (por exemplo, Blizzard) podem viver em um **backend** separado; o front continua estático e consome o que o backend expuser.

---

## Aviso legal

Projeto de fã, sem vínculo com a Blizzard Entertainment. *World of Warcraft* é marca registrada da Blizzard Entertainment, Inc.
