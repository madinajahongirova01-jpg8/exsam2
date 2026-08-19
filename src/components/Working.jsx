import React, { useState } from "react";
import { Box, Button, Typography } from "@mui/material";

function Working() {
  const [open, setOpen] = useState(0);

  const processes = [
    {
      number: "01",
      title: "Consultation",
      text: "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
    },
    {
      number: "02",
      title: "Research and Strategy Development",
      text: "We conduct detailed research about your business, competitors, target audience and market. Based on this information, we create a clear and effective marketing strategy.",
    },
    {
      number: "03",
      title: "Implementation",
      text: "Once the strategy is approved, we begin implementing the planned marketing activities and campaigns while keeping everything aligned with your business goals.",
    },
    {
      number: "04",
      title: "Monitoring and Optimization",
      text: "We continuously monitor campaign performance, analyze the results and make improvements to ensure your marketing activities deliver the best possible results.",
    },
    {
      number: "05",
      title: "Reporting and Communication",
      text: "You receive clear reports about the progress and results of your campaigns. We also maintain regular communication to discuss performance and next steps.",
    },
    {
      number: "06",
      title: "Continual Improvement",
      text: "Marketing is continuously evolving, so we keep improving our strategies and campaigns based on new data, results and opportunities.",
    },
  ];

  return (
    <Box
      className="container"
      sx={{
        width: "100%",
        maxWidth: "1320px",
        mx: "auto",
        px: 2.5,
        py: 6,
        boxSizing: "border-box",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 3,
          mb: 4,
        }}
      >
        <Typography
          sx={{
            bgcolor: "#B7FF50",
            color: "#111",
            fontSize: "28px",
            fontWeight: 500,
            lineHeight: 1,
            px: 0.7,
            py: 0.6,
            borderRadius: "4px",
            whiteSpace: "nowrap",
          }}
        >
          Our Working Process
        </Typography>

        <Typography
          sx={{
            fontSize: "11px",
            lineHeight: 1.25,
            color: "#191A23",
            maxWidth: "180px",
          }}
        >
          Step-by-Step Guide to Achieving Your Business Goals
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        {processes.map((item, index) => {
          const isOpen = open === index;

          return (
            <Box
              key={item.number}
              sx={{
                width: "100%",
                bgcolor: isOpen ? "#B7FF50" : "#F3F3F3",
                border: "1px solid #191A23",
                borderBottom: "5px solid #191A23",
                borderRadius: "24px",
                px: 4,
                py: isOpen ? 3 : 2.5,
                boxSizing: "border-box",
                transition: "0.25s",
              }}
            >
              <Box
                sx={{
                  minHeight: "55px",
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
                    gap: 2,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "31px",
                      fontWeight: 500,
                      lineHeight: 1,
                      color: "#111",
                    }}
                  >
                    {item.number}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "16px",
                      fontWeight: 500,
                      color: "#191A23",
                    }}
                  >
                    {item.title}
                  </Typography>
                </Box>

                <Button
                  onClick={() => setOpen(isOpen ? null : index)}
                  sx={{
                    minWidth: "30px",
                    width: "30px",
                    height: "30px",
                    p: 0,
                    borderRadius: "50%",
                    border: "1px solid #191A23",
                    bgcolor: "#F3F3F3",
                    color: "#191A23",
                    fontSize: "23px",
                    lineHeight: 1,
                    fontWeight: 500,
                    flexShrink: 0,
                  }}
                >
                  {isOpen ? "−" : "+"}
                </Button>
              </Box>

              {isOpen && (
                <Box
                  sx={{
                    mt: 2,
                    pt: 2,
                    borderTop: "1px solid #191A23",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "12px",
                      lineHeight: 1.4,
                      color: "#191A23",
                      maxWidth: "100%",
                    }}
                  >
                    {item.text}
                  </Typography>
                </Box>
              )}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

export default Working;