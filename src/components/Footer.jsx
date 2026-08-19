import React from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
} from "@mui/material";

function Footer() {
  return (
    <Box
      component="footer"
      className="container"
      sx={{
        width: "100%",
        maxWidth: "1320px",
        mx: "auto",
        bgcolor: "#191A23",
        borderRadius: {
          xs: "25px 25px 0 0",
          md: "35px 35px 0 0",
        },
        px: {
          xs: 2.5,
          sm: 4,
          md: 5,
        },
        py: {
          xs: 4,
          md: 5,
        },
        boxSizing: "border-box",
        color: "#fff",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 4,
          flexWrap: "wrap",
          mb: {
            xs: 4,
            md: 5,
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Box
            sx={{
              width: "25px",
              height: "25px",
              bgcolor: "#fff",
              clipPath:
                "polygon(0 12%, 35% 22%, 50% 0, 65% 22%, 100% 12%, 78% 50%, 100% 88%, 65% 78%, 50% 100%, 35% 78%, 0 88%, 22% 50%)",
            }}
          />

          <Typography
            sx={{
              fontSize: {
                xs: "25px",
                md: "27px",
              },
              fontWeight: 500,
              letterSpacing: "-1px",
            }}
          >
            Positivus
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: {
              xs: 2,
              md: 4,
            },
            flexWrap: "wrap",
          }}
        >
          {["About us", "Services", "Use Cases", "Pricing", "Blog"].map(
            (item) => (
              <Typography
                key={item}
                sx={{
                  fontSize: "14px",
                  textDecoration: "underline",
                  cursor: "pointer",
                  "&:hover": {
                    color: "#B9FF66",
                  },
                }}
              >
                {item}
              </Typography>
            )
          )}
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: 1.5,
          }}
        >
          {["in", "f", "♥"].map((item) => (
            <Box
              key={item}
              sx={{
                width: "23px",
                height: "23px",
                borderRadius: "50%",
                bgcolor: "#fff",
                color: "#191A23",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: item === "in" ? "12px" : "14px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {item}
            </Box>
          ))}
        </Box>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "1fr 1.15fr",
          },
          gap: {
            xs: 4,
            md: 6,
          },
          alignItems: "center",
        }}
      >
        <Box>
          <Typography
            sx={{
              display: "inline-block",
              bgcolor: "#B9FF66",
              color: "#111",
              fontSize: "15px",
              fontWeight: 500,
              px: 0.7,
              py: 0.2,
              borderRadius: "4px",
              mb: 2,
            }}
          >
            Contact us:
          </Typography>

          <Typography sx={{ fontSize: "14px", mb: 1.5 }}>
            Email: info@positivus.com
          </Typography>

          <Typography sx={{ fontSize: "14px", mb: 1.5 }}>
            Phone: 555-567-8901
          </Typography>

          <Typography sx={{ fontSize: "14px", mb: 1.5 }}>
            Address: 1234 Main St
          </Typography>

          <Typography sx={{ fontSize: "14px" }}>
            Moonstone City, Stardust State 12345
          </Typography>
        </Box>

        <Box
          sx={{
            bgcolor: "#292A32",
            borderRadius: "12px",
            p: {
              xs: 2,
              md: 4,
            },
          }}
        >
          <Box
            sx={{
              display: "flex",
              gap: 2,
              alignItems: "center",
              flexDirection: {
                xs: "column",
                sm: "row",
              },
            }}
          >
            <TextField
              placeholder="Email"
              fullWidth
              sx={{
                "& .MuiOutlinedInput-root": {
                  height: "52px",
                  borderRadius: "11px",
                  color: "#fff",
                  "& fieldset": {
                    borderColor: "#fff",
                  },
                  "&:hover fieldset": {
                    borderColor: "#B9FF66",
                  },
                },
                "& input::placeholder": {
                  color: "#fff",
                  opacity: 1,
                },
              }}
            />

            <Button
              variant="contained"
              sx={{
                width: {
                  xs: "100%",
                  sm: "190px",
                },
                minWidth: "190px",
                height: "52px",
                bgcolor: "#B9FF66",
                color: "#111",
                borderRadius: "11px",
                textTransform: "none",
                fontSize: "14px",
                boxShadow: "none",
                "&:hover": {
                  bgcolor: "#a5ed55",
                  boxShadow: "none",
                },
              }}
            >
              Subscribe to news
            </Button>
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          width: "100%",
          height: "1px",
          bgcolor: "#777",
          mt: {
            xs: 4,
            md: 5,
          },
          mb: 3,
        }}
      />

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          flexWrap: "wrap",
        }}
      >
        <Typography
          sx={{
            fontSize: "13px",
          }}
        >
          © 2023 Positivus. All Rights Reserved.
        </Typography>

        <Typography
          sx={{
            fontSize: "13px",
            textDecoration: "underline",
            cursor: "pointer",
          }}
        >
          Privacy Policy
        </Typography>
      </Box>
    </Box>
  );
}

export default Footer;