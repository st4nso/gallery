import { projects } from '../data/projects';

/*
Sitemap gerado automaticamente no build: lista a página inicial,
o índice e todos os projetos de src/data/projects.ts.
*/
export function GET() {

  const site = 'https://stanso.com.br';

  const paths = [
    '/',
    '/indice/',
    ...projects.map(
      (project) => `/projetos/${project.slug}/`
    )
  ];

  const urls = paths
    .map(
      (path) =>
        `  <url><loc>${site}${path}</loc></url>`
    )
    .join('\n');

  const xml =
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });

}
