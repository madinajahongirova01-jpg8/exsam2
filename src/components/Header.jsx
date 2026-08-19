import React from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import img1 from "../img/Illustration.png";

function Hero() {
  return (
    <Box
      component="section"
      className="container"
      sx={{
        width: "100%",
        maxWidth: "1440px",
        minHeight: "680px",
        mx: "auto",
        px: {
          xs: 2.5,
          md: 5,
        },
        boxSizing: "border-box",
      }}
    >
      <Box
        component="nav"
        sx={{
          width: "100%",
          minHeight: {
            xs: "80px",
            md: "110px",
          },
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            flexShrink: 0,
          }}
        >
          <Box
            sx={{
              width: {
                xs: "26px",
                md: "30px",
              },
              height: {
                xs: "26px",
                md: "30px",
              },
              bgcolor: "#000",
              clipPath:
                "polygon(0 12%, 35% 22%, 50% 0, 65% 22%, 100% 12%, 78% 50%, 100% 88%, 65% 78%, 50% 100%, 35% 78%, 0 88%, 22% 50%)",
            }}
          />

          <Typography
            sx={{
              fontSize: {
                xs: "23px",
                md: "25px",
              },
              fontWeight: 500,
              lineHeight: 1,
              color: "#111",
              letterSpacing: "-1px",
            }}
          >
            Positivus
          </Typography>
        </Box>

        <Stack
          direction="row"
          alignItems="center"
          sx={{
            display: {
              xs: "none",
              md: "flex",
            },
            gap: 3.5,
          }}
        >
          {["About us", "Services", "Use Cases", "Pricing", "Blog"].map(
            (item) => (
              <Typography
                key={item}
                sx={{
                  fontSize: "17px",
                  color: "#111",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  "&:hover": {
                    opacity: 0.6,
                  },
                }}
              >
                {item}
              </Typography>
            )
          )}

          <Button
            variant="outlined"
            sx={{
              ml: 1,
              minWidth: "206px",
              height: "61px",
              borderRadius: "15px",
              border: "1px solid #191A23",
              color: "#191A23",
              textTransform: "none",
              fontSize: "16px",
              fontWeight: 400,
              "&:hover": {
                border: "1px solid #191A23",
                bgcolor: "#191A23",
                color: "#fff",
              },
            }}
          >
            Request a quote
          </Button>
        </Stack>

        <Button
          sx={{
            display: {
              xs: "flex",
              md: "none",
            },
            minWidth: "42px",
            width: "42px",
            height: "42px",
            p: 0,
            flexDirection: "column",
            gap: "5px",
          }}
        >
          <Box
            sx={{
              width: "24px",
              height: "2px",
              bgcolor: "#111",
            }}
          />
          <Box
            sx={{
              width: "24px",
              height: "2px",
              bgcolor: "#111",
            }}
          />
          <Box
            sx={{
              width: "24px",
              height: "2px",
              bgcolor: "#111",
            }}
          />
        </Button>
      </Box>

      <Box
        sx={{
          width: "100%",
          minHeight: {
            xs: "auto",
            md: "545px",
          },
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "0.95fr 1.05fr",
          },
          alignItems: "center",
          gap: {
            xs: 4,
            md: 5,
          },
          pt: {
            xs: 3,
            md: 2,
          },
          pb: {
            xs: 5,
            md: 4,
          },
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: {
              xs: "100%",
              md: "560px",
            },
            order: {
              xs: 1,
              md: 1,
            },
          }}
        >
          <Typography
            component="h1"
            sx={{
              fontSize: {
                xs: "39px",
                sm: "45px",
                md: "56px",
              },
              lineHeight: {
                xs: 1.08,
                md: 1.08,
              },
              fontWeight: 500,
              letterSpacing: {
                xs: "-1.5px",
                md: "-2px",
              },
              color: "#111",
              mb: {
                xs: 2.5,
                md: 3.5,
              },
            }}
          >
            Navigating the
            <br />
            digital landscape
            <br />
            for success
          </Typography>

          <Typography
            sx={{
              maxWidth: "510px",
              fontSize: {
                xs: "15px",
                md: "17px",
              },
              lineHeight: 1.5,
              color: "#191A23",
              mb: {
                xs: 3,
                md: 4,
              },
            }}
          >
            Our digital marketing agency helps businesses grow and succeed
            online through a range of services including SEO, PPC, social media
            marketing, and content creation.
          </Typography>

          <Button
            variant="contained"
            sx={{
              width: {
                xs: "100%",
                sm: "236px",
              },
              height: "58px",
              borderRadius: "12px",
              bgcolor: "#191A23",
              color: "#fff",
              textTransform: "none",
              fontSize: "16px",
              fontWeight: 400,
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#2b2c35",
                boxShadow: "none",
              },
            }}
          >
            Book a consultation
          </Button>
        </Box>

        <Box
          sx={{
            width: "100%",
            minHeight: {
              xs: "260px",
              sm: "330px",
              md: "480px",
            },
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            order: {
              xs: 2,
              md: 2,
            },
          }}
        >
          <Box
            component="img"
            src={img1}
            alt=""
            sx={{
              width: "100%",
              maxWidth: {
                xs: "360px",
                sm: "470px",
                md: "610px",
              },
              height: "auto",
              objectFit: "contain",
              display: "block",
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}

export default Hero;