import { Box, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

function PhotoLightbox({ imagem, onClose, onNext, onPrevious }) {
  return (
    <Box
      onClick={onClose}
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 1300,
        backgroundColor: "rgba(0, 0, 0, 0.9)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <IconButton
        onClick={onClose}
        sx={{
          position: "absolute",
          top: 16,
          right: 16,
          color: "#fff",
        }}
      >
        <CloseIcon />
      </IconButton>
      <IconButton
        onClick={(event) => {
          event.stopPropagation();
          onPrevious();
        }}
        sx={{
          position: "absolute",
          left: 16,
          top: "50%",
          transform: "translateY(-50%)",
          color: "#fff",
        }}
      >
        <ChevronLeftIcon fontSize="large" />
      </IconButton>
      <IconButton
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
        sx={{
          position: "absolute",
          right: 16,
          top: "50%",
          transform: "translateY(-50%)",
          color: "#fff",
        }}
      >
        <ChevronRightIcon fontSize="large" />
      </IconButton>

      <Box
        component="img"
        src={imagem}
        onClick={(event) => event.stopPropagation()}
        alt="Fotografia ampliada da galeria"
        sx={{
          maxWidth: "90%",
          maxHeight: "85vh",
          objectFit: "contain",
          borderRadius: 2,
        }}
      />
    </Box>
  );
}

export default PhotoLightbox;
