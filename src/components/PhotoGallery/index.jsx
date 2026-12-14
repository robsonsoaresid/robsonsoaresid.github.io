import { useRef, useState } from "react";
import { Box, Typography } from "@mui/material";

import IconButton from "@mui/material/IconButton";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

function PhotoGallery({ images }) {
  const [currentImage, setCurrentImage] = useState(0);
  const touchStartX = useRef(0);

  const handleNextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const handlePrevious = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    const touchEndX = event.changedTouches[0].clientX;
    const difference = touchStartX.current - touchEndX;

    if (difference > 50) {
      handleNextImage();
    }

    if (difference < -50) {
      handlePrevious()
    }
  }

  return (
    <Box sx={{ width: "100%", mt: 2 }}>
      <Typography
        variant="h5"
        sx={{
          color: "#49382f",
          textAlign: "center",
          mb: 2,
        }}
      >
        Galeria de fotos
      </Typography>

      <Box sx={{ position: "relative", width: "100%" }}>
        <Box
          component="img"
          src={images[currentImage]}
          alt="Foto da comunidade"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          sx={{
            width: "100%",
            height: 250,
            objectFit: "cover",
            borderRadius: 2,
            display: "block",
          }}
        />

        <IconButton
          onClick={handlePrevious}
          sx={{
            position: "absolute",
            top: "50%",
            left: 8,
            transform: "translateY(-50%)",
            color: "#fff",
            backgroundColor: "rgba(0,0,0,0.45)",
            "&:hover": {
              backgroundColor: "rgba(0,0,0,0.7)",
            },
          }}
        >
          <ChevronLeftIcon />
        </IconButton>
        <IconButton
          onClick={handleNextImage}
          sx={{
            position: "absolute",
            top: "50%",
            right: 8,
            transform: "translateY(-50%)",
            color: "#fff",
            backgroundColor: "rgba(0,0,0,0.45)",
            "&:hover": {
              backgroundColor: "rgba(0,0,0,0.7)",
            },
          }}
        >
          <ChevronRightIcon />
        </IconButton>
      </Box>
    </Box>
  );
}

export default PhotoGallery;
