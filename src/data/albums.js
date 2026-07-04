import { coverageTypes } from "./siteData.js";

// Carrega TODAS as imagens de todas as subpastas de categoria em
// src/assets/portfolio/<categoria>/*.jpg — automaticamente, sem precisar
// listar arquivos manualmente. Para adicionar fotos a um álbum, basta
// colocar o arquivo .jpg dentro da subpasta correspondente.
const modules = import.meta.glob("../assets/portfolio/*/*.jpg", {
  eager: true,
  import: "default",
});

function imagesForSlug(slug) {
  const paths = Object.keys(modules)
    .filter((path) => path.includes(`/portfolio/${slug}/`))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  return paths.map((path, i) => ({
    id: `${slug}-${i + 1}`,
    src: modules[path],
    alt: `Cleiton Lages Fotografias — ${slug} ${i + 1}`,
  }));
}

export const albums = coverageTypes.map((cat) => {
  const images = imagesForSlug(cat.slug);
  return {
    ...cat,
    images,
    cover: images[0]?.src ?? null,
    count: images.length,
  };
});

export function getAlbumBySlug(slug) {
  return albums.find((album) => album.slug === slug);
}
