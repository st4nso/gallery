# STANSO — portfólio

Site de Lucas Stanso: fotografia de moda, direção de arte e styling. Publicado em https://stanso.com.br (Astro + GitHub Pages).

- **CAMPO** (`/`): mapa de projetos com zoom; no celular vira lista.
- **ÍNDICE** (`/indice`): lista com busca, filtros por área e por função, e contato.
- **Projetos** (`/projetos/<slug>`): dados em `src/data/projects.ts`.

Para editar fotos, textos, créditos e posições, leia **EDITAR_SITE.md**.

## Rodar no computador

```bash
npm install
npm run dev
```

Abra o endereço mostrado pelo Astro, normalmente `http://localhost:4321/`.

## Publicar

Todo envio para a branch `main` publica o site sozinho (GitHub Actions → GitHub Pages).
