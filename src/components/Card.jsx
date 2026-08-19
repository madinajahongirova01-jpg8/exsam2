import React from "react";
import { Box, Button, Typography } from "@mui/material";
import img1 from "../img/Illustration (1).png";
import img2 from "../img/Illustration (2).png";
import img3 from "../img/tokyo-browser-window-with-emoticon-likes-and-stars-around 2.png";
import img4 from "../img/tokyo-sending-messages-from-one-place-to-another 1.png";
import img5 from "../img/Illustration (3).png";
import img6 from "../img/tokyo-volumetric-analytics-of-different-types-in-web-browsers 2.png";

function Services() {
  const services = [
    {
      title: "Search engine optimization",
      image: img1,
      color: "#F3F3F3",
      titleColor: "#B7FF50",
      buttonColor: "#191A23",
      arrowColor: "#B7FF50",
    },
    {
      title: "Pay-per-click advertising",
      image: img2,
      color: "#B7FF50",
      titleColor: "#fff",
      buttonColor: "#191A23",
      arrowColor: "#B7FF50",
    },
    {
      title: "Social Media Marketing",
      image: img3,
      color: "#191A23",
      titleColor: "#fff",
      buttonColor: "#fff",
      arrowColor: "#191A23",
    },
    {
      title: "Email Marketing",
      image: img4,
      color: "#F3F3F3",
      titleColor: "#B7FF50",
      buttonColor: "#191A23",
      arrowColor: "#B7FF50",
    },
    {
      title: "Content Creation",
      image: img5,
      color: "#B7FF50",
      titleColor: "#fff",
      buttonColor: "#191A23",
      arrowColor: "#B7FF50",
    },
    {
      title: "Analytics and Tracking",
      image: img6,
      color: "#191A23",
      titleColor: "#B7FF50",
      buttonColor: "#fff",
      arrowColor: "#191A23",
    },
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
        marginRight: "160px",
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, 1fr)",
          },
          gap: 3.5,
        }}
      >
        {services.map((item) => (
          <Box
            key={item.title}
            sx={{
              width: "100%",
              maxWidth: {
                xs: "100%",
                md: "550px",
              },
              height: {
                xs: "190px",
                md: "220px",
              },
              bgcolor: item.color,
              border: "1px solid #191A23",
              borderBottom: "6px solid #191A23",
              borderRadius: {
                xs: "25px",
                md: "30px",
              },
              p: {
                xs: 2.5,
                md: 4,
              },
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: "flex-start",
                zIndex: 2,
                minWidth: 0,
              }}
            >
              <Typography
                sx={{
                  maxWidth: {
                    xs: "150px",
                    md: "210px",
                  },
                  bgcolor: item.titleColor,
                  color: "#111",
                  fontSize: {
                    xs: "18px",
                    md: "22px",
                  },
                  lineHeight: 1.12,
                  fontWeight: 500,
                  letterSpacing: "-0.5px",
                  px: 0.5,
                  py: 0.2,
                  borderRadius: "4px",
                }}
              >
                {item.title}
              </Typography>

              <Button
                sx={{
                  minWidth: "auto",
                  p: 0,
                  color:
                    item.color === "#191A23"
                      ? "#fff"
                      : "#191A23",
                  textTransform: "none",
                  fontSize: {
                    xs: "13px",
                    md: "15px",
                  },
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: {
                      xs: "28px",
                      md: "30px",
                    },
                    height: {
                      xs: "28px",
                      md: "30px",
                    },
                    borderRadius: "50%",
                    bgcolor: item.buttonColor,
                    color: item.arrowColor,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "20px",
                    fontWeight: 500,
                    flexShrink: 0,
                  }}
                >
                  ↗
                </Box>

                Learn more
              </Button>
            </Box>

            <Box
              sx={{
                width: {
                  xs: "45%",
                  md: "48%",
                },
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Box
                component="img"
                src={item.image}
                alt=""
                sx={{
                  width: "100%",
                  maxWidth: {
                    xs: "145px",
                    md: "210px",
                  },
                  maxHeight: {
                    xs: "135px",
                    md: "170px",
                  },
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default Services;