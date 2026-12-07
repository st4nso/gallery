import sizes from './image-sizes.json';

/*
Largura e altura de cada imagem de public/images.
Usado como atributo nas <img> para a página não "pular" enquanto carrega.
A tabela image-sizes.json é gerada por otimizar_portfolio.py.
*/
const table = sizes as Record<string, [number, number]>;

export const imageSize = (
  src?: string
): { width?: number; height?: number } => {

  if (!src) return {};

  let key = src;

  try {
    key = decodeURIComponent(src);
  } catch {
    // mantém o caminho como veio
  }

  const found = table[key];

  return found
    ? { width: found[0], height: found[1] }
    : {};

};
