import React from "react";
import { Box, Button, Typography } from "@mui/material";
import img1 from "../img/Picture.png"
function Team() {
  const team = [
    {
      name: "John Smith",
      role: "CEO and Founder",
      image: img1,
      text: "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
    },
    {
      name: "Jane Doe",
      role: "Michael Brown",
      image: img1,
      text: "7+ years of experience in project management and team leadership. Strong organizational and communication skills",
    },
    {
      name: "Michael Brown",
      role: "Senior SEO Specialist",
      image:img1,
      text: "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization",
    },
    {
      name: "Emily Johnson",
      role: "PPC Manager",
      image: img1,
      text: "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis",
    },
    {
      name: "Brian Williams",
      role: "Social Media Specialist",
      image: img1,
      text: "4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement",
    },
    {
      name: "Sarah Kim",
      role: "Content Creator",
      image: img1,
      text: "2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries",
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
          mb: 6,
        }}
      >
        <Typography
          sx={{
            bgcolor: "#B7FF50",
            color: "#111",
            fontSize: "28px",
            fontWeight: 500,
            lineHeight: 1,
            px: 0.6,
            py: 0.5,
            borderRadius: "5px",
          }}
        >
          Team
        </Typography>

        <Typography
          sx={{
            maxWidth: "330px",
            fontSize: "12px",
            lineHeight: 1.3,
            color: "#191A23",
          }}
        >
          Meet the skilled and experienced team behind our successful digital
          marketing strategies
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(3, 1fr)",
          },
          gap: 3,
        }}
      >
        {team.map((person) => (
          <Box
            key={person.name}
            sx={{
              minHeight: "215px",
              border: "1px solid #191A23",
              borderBottom: "5px solid #191A23",
              borderRadius: "27px",
              p: 2.7,
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              bgcolor: "#fff",
            }}
          >
            <Box
              sx={{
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
                  gap: 1.5,
                }}
              >
                <Box
                  sx={{
                    width: "68px",
                    height: "68px",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      width: "62px",
                      height: "62px",
                      bgcolor: "#B7FF50",
                      borderRadius: "45% 55% 45% 55%",
                      transform: "rotate(45deg)",
                    }}
                  />

                  <Box
                    component="img"
                    src={person.image}
                    alt={person.name}
                    sx={{
                      position: "relative",
                      width: "58px",
                      height: "58px",
                      objectFit: "contain",
                      zIndex: 1,
                    }}
                  />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      fontSize: "14px",
                      fontWeight: 500,
                      color: "#191A23",
                      lineHeight: 1.2,
                    }}
                  >
                    {person.name}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "11px",
                      color: "#191A23",
                      mt: 0.3,
                      lineHeight: 1.2,
                    }}
                  >
                    {person.role}
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  width: "23px",
                  height: "23px",
                  borderRadius: "50%",
                  bgcolor: "#191A23",
                  color: "#B7FF50",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                in
              </Box>
            </Box>

            <Box
              sx={{
                width: "100%",
                height: "1px",
                bgcolor: "#777",
                my: 2,
              }}
            />

            <Typography
              sx={{
                fontSize: "11px",
                lineHeight: 1.35,
                color: "#191A23",
              }}
            >
              {person.text}
            </Typography>
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          mt: 3,
        }}
      >
        <Button
          sx={{
            width: "174px",
            height: "44px",
            bgcolor: "#191A23",
            color: "#fff",
            borderRadius: "8px",
            textTransform: "none",
            fontSize: "13px",
            fontWeight: 400,
            "&:hover": {
              bgcolor: "#2b2c35",
            },
          }}
        >
          See all team
        </Button>
      </Box>
    </Box>
  );
}

export default Team;