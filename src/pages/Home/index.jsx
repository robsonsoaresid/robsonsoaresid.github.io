import { Box, Button, Typography } from "@mui/material";
import capela from "../../assets/capela.webp";
import PhotoGallery from "../../components/PhotoGallery";
import { Link as RouterLink } from "react-router-dom";

import { fotosCelebracao, fotosFestejo } from "../../data/galleryImages";

function Home() {
  return (
    <Box component="main">
      <Box
        sx={{
          minHeight: { xs: "70vh", md: "85vh" },
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.35), rgba(2, 2, 2, 0.35)), url(${capela})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          pb: { xs: 6, md: 10 },
          alignItems: "center",
          textAlign: "center",
          color: "#fff",
          px: 2,
        }}
      >
        <Box
          sx={{
            width: "100px",
            height: "2px",
            backgroundColor: "#E8DDC9",
            mb: 2,
          }}
        />
        <Typography
          variant="h5"
          sx={{
            fontFamily: '"Libre Baskerville", serif',
            fontSize: { xs: "1rem", md: "1.4rem" },
            color: "#FAF6ED",
            textShadow: "0 2px 8px rgba(0,0,0,0.6)",
          }}
        >
          Bem-vindos à nossa Igreja!
        </Typography>
      </Box>
      <Box
        component="section"
        id="programcao"
        sx={{
          backgroundColor: "#FAF6ED",
          py: { xs: 2, md: 10 },
          px: 2,
        }}
      >
        <Typography
          variant="h2"
          sx={{
            color: "#49382f",
            textAlign: "center",
            mb: 2,
          }}
        >
          Programação
        </Typography>
        <Typography
          sx={{
            color: "#6b5a50",
            textAlign: "center",
            maxWidth: "650px",
            mx: "auto",
            lineHeight: 1.8,
            mt: 2,
          }}
        >
          Acompanhe os momentos de fé e celebração da nossa comunidade. Será uma
          alegria receber você!
        </Typography>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 3,
            mt: 4,
          }}
        >
          <Box
            sx={{
              width: { xs: "100%", sm: "350px" },
            }}
          >
            <Box
              sx={{
                width: { xs: "100%", sm: "350px" },
                backgroundColor: "#fff",
                borderRadius: 2,
                p: 3,
                textAlign: "center",
                boxShadow: "0 4px 15px rgba(73, 56, 47, 0.10)",
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  color: "#49382f",
                  mb: 2,
                }}
              >
                Celebração aos domingos
              </Typography>
              <Typography
                sx={{
                  color: "#6b5a50",
                  lineHeight: 1.8,
                }}
              >
                Todos os domingos, às 19h30, nossa comunidade se reúne para
                celebrar a fé, a oração e a união em Cristo.
              </Typography>
            </Box>
            <PhotoGallery images={fotosCelebracao} />
          </Box>
          <Box
            sx={{
              width: { xs: "100%", sm: "350px" },
            }}
          >
            <Box
              sx={{
                width: { xs: "100%", sm: "350px" },
                backgroundColor: "#fff",
                borderRadius: 2,
                p: 3,
                textAlign: "center",
                boxShadow: "0 4px 15px rgba(73, 56, 47, 0.10)",
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  color: "#49382f",
                  mb: 2,
                }}
              >
                Festejo de Santa Luzia
              </Typography>
              <Typography
                sx={{
                  color: "#6b5a50",
                  lineHeight: 1.8,
                }}
              >
                Todos os anos, de 05 a 13 de dezembro, nossa comunidade se reúne
                para homenagear a padroeira da comunidade, Santa Luzia.
              </Typography>
            </Box>
            <PhotoGallery images={fotosFestejo} />
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 5,
          }}
        >
          <Button
            component={RouterLink}
            to="/galeria"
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
            Ver todas as fotografias
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default Home;
