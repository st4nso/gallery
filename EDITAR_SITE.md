# Como editar o site STANSO

O site tem duas páginas principais:

- **CAMPO** (página inicial, `/`): o mapa com as capas dos projetos. No computador dá para arrastar e usar a barra de zoom (canto inferior direito). No celular vira uma lista.
- **ÍNDICE** (`/indice`): lista com busca, filtros por área (MODA / MÚSICA / ARQUIVO) e por função, e a seção de contato.

Quase tudo de cada projeto fica em **`src/data/projects.ts`**. Os textos da página da SCROLL ficam em `src/data/scroll.ts`.

---

## 1. Um projeto em `src/data/projects.ts`

```ts
{
  slug: 'palato',                 // endereço: /projetos/palato
  title: 'PALATO',
  year: '2026',
  type: 'Editorial',              // aparece no ÍNDICE
  roles: ['Fotografia', 'Direção de arte', 'Edição'],   // suas funções (aparecem na página)
  categories: ['fotografia', 'direção de arte', 'edição'], // filtros por função no ÍNDICE

  description: '',                // texto do projeto; vazio = página só com créditos

  hero: '/images/palato/foto-1.webp',        // foto principal da página
  fieldImage: '/images/palato/foto-11.webp', // capa no CAMPO (se não tiver, usa a hero)

  gallery: [                       // fotos da página, nesta ordem
    '/images/palato/foto-9805.webp',
    '/images/palato/foto-1-4.webp',
  ],

  credits: [
    { label: 'Direção criativa', value: 'Clara Ruiz' },
    { label: 'Fotografia', value: 'Lucas Stanso' },
  ],

  field: {                         // posição e tamanho da capa no CAMPO (computador)
    x: 1110, y: 960,               // posição no mapa (o mapa tem 2900 x 2000)
    width: 400,                    // largura da capa
    imageHeight: 500,              // altura da foto
    fit: 'cover',                  // 'cover' recorta, 'contain' mostra inteira
    z: 9                           // quem fica por cima quando encosta
  },

  zone: 'fashion'                  // área: 'scroll' ou 'fashion' = MODA,
                                   //       'music' = MÚSICA, 'archive' = ARQUIVO
}
```

A ordem dos projetos neste arquivo define o botão **PRÓXIMO** no fim de cada página.

## 2. Ordem no celular e no CAMPO

A ordem da lista do CAMPO no celular fica em `src/pages/campo.astro`, na lista `projectOrder` (separada em MODA, MÚSICA e ARQUIVO). Um projeto que não estiver na lista vai para o fim.

## 3. Adicionar um projeto novo

1. Crie uma pasta em `public/images/` com o nome do projeto (sem acento é mais seguro) e coloque as fotos. Pode ser JPG, PNG ou TIFF.
2. Copie um projeto parecido em `src/data/projects.ts`, troque `slug`, título, fotos, créditos, `field` e `zone`. Pode citar as fotos com a extensão original (`.jpg`, `.tif`...).
3. Coloque o `slug` em `projectOrder`, no `src/pages/campo.astro`.
4. Rode o otimizador (próximo item).
5. Envie para o GitHub (`main`). O site é publicado sozinho em 1 a 2 minutos.

## 4. Otimizador de imagens

```bash
pip install pillow        # só na primeira vez
python otimizar_portfolio.py
```

Ele:

- converte as fotos novas para WebP (até 2400 px, cores em sRGB) e atualiza os caminhos no código;
- gera a miniatura leve de cada projeto para o CAMPO (`public/images/_campo/`);
- gera a imagem de prévia de link de cada projeto (`public/og/`), usada no WhatsApp, Instagram etc.;
- atualiza a tabela de tamanhos das imagens (`src/data/image-sizes.json`), que evita que a página "pule" ao carregar.

Rode sempre que trocar ou adicionar fotos. Se esquecer, o site continua funcionando, só fica mais pesado e sem a prévia do projeto novo.

## 5. O que é automático

- **Google e prévia de link**: título, descrição (texto do projeto ou, se vazio, tipo, ano e créditos) e imagem de cada página. Componente: `src/components/Seo.astro`.
- **Sitemap**: `/sitemap.xml` lista todos os projetos sozinho.
- **Página 404**: `src/pages/404.astro`.
- **Ícone da aba**: `public/favicon.svg`, `public/favicon-32.png` e `public/apple-touch-icon.png`.

## 6. Páginas com layout próprio

FEED, IRL, SEM DOC e I'M SO PROUD OF U têm páginas próprias em `src/pages/projetos/`. Os dados (fotos, créditos) continuam vindo de `projects.ts`; o layout é que é diferente. Os outros projetos usam o modelo comum `src/pages/projetos/[slug].astro`.
