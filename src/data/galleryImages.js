// Carrega automaticamente todas as imagens de src/assets/portfolio,
// já otimizadas e ordenadas numericamente pelo nome do arquivo.
// Para adicionar/remover fotos do portfólio, basta editar os arquivos
// dentro de src/assets/portfolio — nenhum código precisa mudar.
const modules = import.meta.glob("../assets/portfolio/*.jpg", {
  eager: true,
  import: "default",
});

export const galleryImages = Object.keys(modules)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map((path, i) => ({
    id: i + 1,
    src: modules[path],
    alt: `Cleiton Lages Fotografias — fotografia ${i + 1} do portfólio`,
  }));
