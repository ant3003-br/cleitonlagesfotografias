const modules = import.meta.glob("../assets/hero/celular/*.jpg", {
  eager: true,
  import: "default",
});

export const heroImagesMobile = Object.keys(modules)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map((path, i) => ({
    src: modules[path],
    alt: `Cleiton Lages Fotografias — fotografia em destaque (celular) ${i + 1}`,
  }));
