import React from "react";
import { Box, Button, Typography } from "@mui/material";
import img1 from "../img/Illustration (4).png";

function CaseStudies() {
  const cases = [
    "For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.",
    "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.",
    "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.",
  ];

  return (
    <Box
      className="container m-auto"
      sx={{
        width: "100%",
        maxWidth: "1320px",
        mx: "auto",
        px: 2.5,
        py: 5,
        boxSizing: "border-box",
      }}
    >
      <Box
        sx={{
          width: "100%",
          minHeight: "230px",
          bgcolor: "#F3F3F3",
          borderRadius: "30px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 5,
          boxSizing: "border-box",

          "@media (max-width: 600px)": {
            minHeight: "auto",
            flexDirection: "column",
            alignItems: "stretch",
            px: 2.5,
            py: 3,
            borderRadius: "25px",
            gap: 3,
          },
        }}
      >
        <Box
          sx={{
            width: "45%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",

            "@media (max-width: 600px)": {
              width: "100%",
            },
          }}
        >
          <Typography
            sx={{
              fontSize: "20px",
              fontWeight: 500,
              color: "#191A23",
              mb: 1.5,

              "@media (max-width: 600px)": {
                fontSize: "22px",
              },
            }}
          >
            Let’s make things happen
          </Typography>

          <Typography
            sx={{
              maxWidth: "400px",
              fontSize: "13px",
              lineHeight: 1.3,
              color: "#191A23",
              mb: 2.5,

              "@media (max-width: 600px)": {
                maxWidth: "100%",
                fontSize: "14px",
                lineHeight: 1.45,
              },
            }}
          >
            Contact us today to learn more about how our digital marketing
            services can help your business grow and succeed online.
          </Typography>

          <Button
            variant="contained"
            sx={{
              width: "190px",
              height: "45px",
              bgcolor: "#191A23",
              borderRadius: "8px",
              color: "#fff",
              textTransform: "none",
              fontSize: "13px",
              fontWeight: 400,
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#2b2c35",
                boxShadow: "none",
              },

              "@media (max-width: 600px)": {
                width: "100%",
                height: "50px",
                fontSize: "14px",
              },
            }}
          >
            Get your free proposal
          </Button>
        </Box>

        <Box
          sx={{
            width: "50%",
            height: "230px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",

            "@media (max-width: 600px)": {
              width: "100%",
              height: "220px",
            },
          }}
        >
          <Box
            component="img"
            src={img1}
            alt="Let's make things happen"
            sx={{
              width: "100%",
              maxWidth: "430px",
              height: "100%",
              objectFit: "contain",

              "@media (max-width: 600px)": {
                maxWidth: "320px",
              },
            }}
          />
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 3,
          mt: 13,
          mb: 7,

          "@media (max-width: 600px)": {
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 2,
            mt: 7,
            mb: 4,
          },
        }}
      >
        <Typography
          sx={{
            bgcolor: "#B7FF50",
            color: "#111",
            fontSize: "32px",
            fontWeight: 500,
            lineHeight: 1,
            px: 0.5,
            py: 0.5,
            borderRadius: "5px",

            "@media (max-width: 600px)": {
              fontSize: "27px",
            },
          }}
        >
          Case Studies
        </Typography>

        <Typography
          sx={{
            maxWidth: "450px",
            fontSize: "13px",
            lineHeight: 1.35,
            color: "#191A23",

            "@media (max-width: 600px)": {
              maxWidth: "100%",
              fontSize: "14px",
              lineHeight: 1.45,
            },
          }}
        >
          Explore Real-Life Examples of Our Proven Digital Marketing Success
          through Our Case Studies
        </Typography>
      </Box>

      <Box
        sx={{
          width: "100%",
          bgcolor: "#191A23",
          borderRadius: "30px",
          p: 5,
          boxSizing: "border-box",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",

          "@media (max-width: 600px)": {
            borderRadius: "25px",
            p: 3,
            display: "flex",
            flexDirection: "column",
          },
        }}
      >
        {cases.map((item, index) => (
          <Box
            key={index}
            sx={{
              px: 3,
              borderRight:
                index !== cases.length - 1
                  ? "1px solid #777"
                  : "none",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",

              "@media (max-width: 600px)": {
                px: 0,
                py: 3,
                borderRight: "none",
                borderBottom:
                  index !== cases.length - 1
                    ? "1px solid #777"
                    : "none",
              },
            }}
          >
            <Typography
              sx={{
                color: "#fff",
                fontSize: "13px",
                lineHeight: 1.3,
                mb: 2,

                "@media (max-width: 600px)": {
                  fontSize: "14px",
                  lineHeight: 1.5,
                },
              }}
            >
              {item}
            </Typography>

            <Button
              sx={{
                p: 0,
                minWidth: "auto",
                color: "#B7FF50",
                textTransform: "none",
                fontSize: "13px",
                fontWeight: 400,
                gap: 1,

                "@media (max-width: 600px)": {
                  fontSize: "14px",
                },
              }}
            >
              Learn more

              <Box
                component="span"
                sx={{
                  fontSize: "23px",
                  lineHeight: 1,
                }}
              >
                ↗
              </Box>
            </Button>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default CaseStudies;