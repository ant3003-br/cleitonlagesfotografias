import { coverageTypes } from "./siteData.js";

const modules = import.meta.glob("../assets/portfolio/*/*.jpg", {
  eager: true,
  import: "default",
});

function isCoverFilename(path) {
  const filename = path.split("/").pop() ?? "";
  const nameWithoutExt = filename.replace(/\.[^.]+$/, "").toLowerCase();
  return nameWithoutExt === "capa" || nameWithoutExt === "cover";
}

function sortWithCoverFirst(paths) {
  return [...paths].sort((a, b) => {
    const aCover = isCoverFilename(a);
    const bCover = isCoverFilename(b);
    if (aCover && !bCover) return -1;
    if (bCover && !aCover) return 1;
    return a.localeCompare(b, undefined, { numeric: true });
  });
}

function imagesForSlug(slug) {
  const paths = sortWithCoverFirst(
    Object.keys(modules).filter((path) => path.includes(`/portfolio/${slug}/`))
  );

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
