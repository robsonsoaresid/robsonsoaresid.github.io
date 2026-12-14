export const fotosCelebracao = Object.entries(
  import.meta.glob("../assets/celebracao/*.webp", {
    eager: true,
    import: "default",
  }),
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, imagem]) => imagem);

export const fotosFestejo = Object.entries(
  import.meta.glob("../assets/festejo/*.webp", {
    eager: true,
    import: "default",
  }),
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, imagem]) => imagem);
