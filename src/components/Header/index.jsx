import { Box, Typography, useMediaQuery } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width:600px)");
  return (
    <header>
      <Box
        sx={{
          width: "100%",
          backgroundColor: "#4b3d36",
          display: "flex",
          flexDirection: {
            xs: "column",
            sm: "row",
          },
          alignItems: {
            xs: "stretch",
            sm: "center",
          },
          justifyContent: "space-between",
          position: "relative",
          zIndex: 10,
        }}
      >
        <Box
          component="nav"
          sx={{
            backgroundColor: "#4b3d36",
            color: "#fff",
            p: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: "1.1rem", sm: "2.5rem" },
                fontWeight: 600,
                color: "#faf6ed",
                letterSpacing: "1px",
              }}
            >
              Capela Santa Luzia
            </Typography>

            {isMobile && (
              <IconButton
                color="inherit"
                aria-label="abrir menu"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <CloseIcon /> : <MenuIcon />}
              </IconButton>
            )}
          </Box>
        </Box>
        <Box
          component="ul"
          sx={{
            display: {
              xs: menuOpen ? "flex" : "none",
              sm: "flex",
            },
            flexDirection: {
              xs: "column",
              sm: "row",
            },
            backgroundColor: {
              xs: "#4b3d36",
              sm: "#4b3d36",
            },

            color: {
              xs: "#fdf1eb",
              sm: "#faf6ed",
            },
            border: {
              xs: "1px solid rgba(255, 255, 255, 0.35)",
              sm: "none",
            },
            width: { xs: "100%", sm: "auto" },
            boxSizing: "border-box",
            gap: 3,
            listStyle: "none",
            m: 0,
            p: 2,
            fontFamily: "Libre Baskerville, serif",
            fontSize: "0.85rem",
            "& a": {
              color: "inherit",
              textDecoration: "none",
              transition: "color 0.3s",
            },
            "& a:hover": {
              opacity: 0.75,
            },
            position: {
              xs: "absolute",
              sm: "static",
            },
            top: "100%",
            left: 0,
            zIndex: 10,
          }}
        >
          <li>
            <a href="#início" onClick={() => setMenuOpen(false)}>
              Início
            </a>
          </li>
          <li>
            <a href="#nossa-historia" onClick={() => setMenuOpen(false)}>
              Nossa História
            </a>
          </li>
          <li>
            <a href="#comunidade" onClick={() => setMenuOpen(false)}>
              Comunidade
            </a>
          </li>
          <li>
            <a href="#doe" onClick={() => setMenuOpen(false)}>
              Doe
            </a>
          </li>
          <li>
            <a href="#contato" onClick={() => setMenuOpen(false)}>
              Contato
            </a>
          </li>
        </Box>
      </Box>
    </header>
  );
}

export default Header;
