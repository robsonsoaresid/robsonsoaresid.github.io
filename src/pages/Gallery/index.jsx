import { Box, Typography, Button } from "@mui/material";

import { fotosCelebracao, fotosFestejo } from "../../data/galleryImages";
import { useState } from "react";
import PhotoLightbox from "../../components/PhotoLightbox";
import { Link as RouterLink } from "react-router-dom";

function Gallery() {
  const [galeriaSelecionada, setGaleriaSelecionada] = useState(null);
  const [indiceSelecionado, setIndiceSelecionado] = useState(0);
  const handleNextImage = () => {
    setIndiceSelecionado(
      (indiceAtual) => (indiceAtual + 1) % galeriaSelecionada.length,
    );
  };

  const handlePreviousImage = () => {
    setIndiceSelecionado(
      (indiceAtual) =>
        (indiceAtual - 1 + galeriaSelecionada.length) %
        galeriaSelecionada.length,
    );
  };
  return (
    <Box
      component="main"
      sx={{
        backgroundColor: "#FAF6ED",
        minHeight: "100vh",
        px: { xs: 2, md: 8 },
        py: { xs: 5, md: 8 },
      }}
    >
      <Typography
        variant="h1"
        sx={{
          color: "#49382F",
          fontSize: { xs: "2.2rem", md: "3rem" },
          textAlign: "center",
          mb: 5,
        }}
      >
        Galeria de fotografia
      </Typography>

      <Typography
        variant="h2"
        sx={{
          color: "#49382F",
          fontSize: { xs: "1.8rem", md: "2.3rem" },
          mb: 3,
        }}
      >
        Celebrações
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, 1fr)",
            sm: "repeat(3, 1fr)",
            md: "repeat(4, 1fr)",
          },
          gap: 2,
        }}
      >
        {fotosCelebracao.map((imagem, index) => (
          <Box
            key={imagem}
            component="img"
            src={imagem}
            onClick={() => {
              setGaleriaSelecionada(fotosCelebracao);
              setIndiceSelecionado(index);
            }}
            alt={`Fotografia da celebração ${index + 1}`}
            loading="lazy"
            sx={{
              width: "100%",
              aspectRatio: "4 / 3",
              objectFit: "cover",
              borderRadius: 2,
            }}
          />
        ))}
      </Box>

      <Typography
        variant="h2"
        sx={{
          fontFamily: "Cormorant Garamond",
          color: "#49382F",
          fontSize: { xs: "1.8rem", md: "2.3rem" },
          fontWeight: 600,
          mb: 3,
          mt: 8,
        }}
      >
        Festejo de Santa Luzia
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, 1fr)",
            sm: "repeat(3, 1fr)",
            md: "repeat(4, 1fr)",
          },
          gap: 2,
        }}
      >
        {fotosFestejo.map((imagem, index) => (
          <Box
            key={imagem}
            component="img"
            src={imagem}
            onClick={() => {
              setGaleriaSelecionada(fotosFestejo);
              setIndiceSelecionado(index);
            }}
            alt={`Fotografia do festejo ${index + 1}`}
            loading="lazy"
            sx={{
              width: "100%",
              aspectRatio: "4 / 3",
              objectFit: "cover",
              borderRadius: 2,
            }}
          />
        ))}
      </Box>
      {galeriaSelecionada && (
        <PhotoLightbox
          imagem={galeriaSelecionada[indiceSelecionado]}
          onClose={() => setGaleriaSelecionada(null)}
          onNext={handleNextImage}
          onPrevious={handlePreviousImage}
        />
      )}

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 6,
        }}
      >
        <Button
          component={RouterLink}
          to="/"
          variant="contained"
          sx={{
            backgroundColor: "#49382F",
            color: "#FAF6ED",
            px: 4,
            py: 1.5,
            "&:hover": {
              backgroundColor: "#6B5A50",
            },
          }}
        >
          Voltar para o início
        </Button>
      </Box>
    </Box>
  );
}

export default Gallery;
