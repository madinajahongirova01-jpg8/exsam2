import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function Swaiper() {
  const testimonials = [
    {
      text: "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
      name: "John Smith",
      role: "Marketing Director at XYZ Corp",
    },
    {
      text: "Positivus has helped us improve our online presence and reach more customers. Their team is professional and always ready to help. We have seen great results since working with them.",
      name: "Jane Doe",
      role: "CEO at ABC Company",
    },
    {
      text: "We are very happy with the results of our digital marketing campaigns. Positivus understood our goals and created a strategy that delivered excellent results.",
      name: "Michael Brown",
      role: "Founder at Brown Studio",
    },
    {
      text: "The Positivus team is reliable, creative and very professional. They helped our business grow and increased our website traffic significantly.",
      name: "Sarah Wilson",
      role: "Marketing Manager at Digital Co",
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
          flexWrap: "wrap",
        }}
      >
        <Typography
          sx={{
            bgcolor: "#B9FF66",
            color: "#111",
            fontSize: {
              xs: "27px",
              md: "31px",
            },
            fontWeight: 500,
            px: 0.7,
            py: 0.3,
            borderRadius: "5px",
          }}
        >
          Testimonials
        </Typography>

        <Typography
          sx={{
            maxWidth: "370px",
            fontSize: "14px",
            lineHeight: 1.3,
            color: "#191A23",
          }}
        >
          Hear from Our Satisfied Clients: Read Our Testimonials to Learn More
          about Our Digital Marketing Services
        </Typography>
      </Box>

      <Box
        sx={{
          bgcolor: "#191A23",
          borderRadius: {
            xs: "25px",
            md: "35px",
          },
          py: {
            xs: 5,
            md: 7,
          },
          px: {
            xs: 2,
            md: 5,
          },
          overflow: "hidden",
        }}
      >
        <Swiper
          modules={[Navigation, Pagination]}
          navigation={{
            prevEl: ".testimonial-prev",
            nextEl: ".testimonial-next",
          }}
          pagination={{
            el: ".testimonial-pagination",
            clickable: true,
          }}
          spaceBetween={38}
          slidesPerView={3}
          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 25,
            },
            1100: {
              slidesPerView: 3,
              spaceBetween: 38,
            },
          }}
          style={{
            width: "100%",
          }}
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.name}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  height: "330px",
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    minHeight: {
                      xs: "220px",
                      md: "180px",
                    },
                    border: "1px solid #B9FF66",
                    borderRadius: "25px",
                    p: {
                      xs: 3,
                      md: 3.5,
                    },
                    boxSizing: "border-box",
                    position: "relative",
                    color: "#fff",
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      bottom: "-20px",
                      left: "45px",
                      width: "35px",
                      height: "35px",
                      bgcolor: "#191A23",
                      borderRight: "1px solid #B9FF66",
                      borderBottom: "1px solid #B9FF66",
                      transform: "rotate(45deg)",
                    },
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: {
                        xs: "13px",
                        md: "14px",
                      },
                      lineHeight: 1.45,
                      color: "#fff",
                    }}
                  >
                    “{item.text}”
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: "100%",
                    pl: 6,
                    mt: 4,
                  }}
                >
                  <Typography
                    sx={{
                      color: "#B9FF66",
                      fontSize: "15px",
                      fontWeight: 500,
                    }}
                  >
                    {item.name}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#fff",
                      fontSize: "13px",
                    }}
                  >
                    {item.role}
                  </Typography>
                </Box>
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: {
              xs: 4,
              md: 12,
            },
            mt: 2,
          }}
        >
          <IconButton
            className="testimonial-prev"
            sx={{
              color: "#777",
              fontSize: "30px",
              "&:hover": {
                color: "#fff",
              },
            }}
          >
            ←
          </IconButton>

          <Box
            className="testimonial-pagination"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              "& .swiper-pagination-bullet": {
                width: "8px",
                height: "8px",
                bgcolor: "#fff",
                opacity: 1,
              },
              "& .swiper-pagination-bullet-active": {
                bgcolor: "#B9FF66",
              },
            }}
          />

          <IconButton
            className="testimonial-next"
            sx={{
              color: "#fff",
              fontSize: "30px",
              "&:hover": {
                color: "#B9FF66",
              },
            }}
          >
            →
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}

export default Swaiper;