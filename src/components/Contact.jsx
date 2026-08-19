import React, { useState } from "react";
import {
  Box,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  TextField,
  Typography,
} from "@mui/material";

function Contact() {
  const [type, setType] = useState("sayHi");

  return (
    <Box
      className="container"
      sx={{
        width: "100%",
        maxWidth: "1320px",
        mx: "auto",
        px: {
          xs: 2.5,
          md: 5,
        },
        py: {
          xs: 5,
          md: 6,
        },
        boxSizing: "border-box",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 3,
          mb: {
            xs: 4,
            md: 6,
          },
          flexWrap: "wrap",
        }}
      >
        <Typography
          sx={{
            bgcolor: "#B9FF66",
            color: "#111",
            fontSize: {
              xs: "28px",
              md: "32px",
            },
            fontWeight: 500,
            lineHeight: 1,
            px: 0.7,
            py: 0.6,
            borderRadius: "5px",
          }}
        >
          Contact Us
        </Typography>

        <Typography
          sx={{
            maxWidth: "300px",
            fontSize: {
              xs: "13px",
              md: "14px",
            },
            lineHeight: 1.3,
            color: "#191A23",
          }}
        >
          Connect with Us: Let’s Discuss Your Digital Marketing Needs
        </Typography>
      </Box>

      <Box
        sx={{
          width: "100%",
          minHeight: {
            xs: "auto",
            md: "590px",
          },
          bgcolor: "#F3F3F3",
          borderRadius: {
            xs: "25px",
            md: "35px",
          },
          px: {
            xs: 2.5,
            sm: 4,
            md: 10,
          },
          py: {
            xs: 4,
            md: 5,
          },
          boxSizing: "border-box",
          display: "flex",
          alignItems: "flex-start",
        }}
      >
        <Box
          component="form"
          sx={{
            width: {
              xs: "100%",
              sm: "80%",
              md: "500px",
            },
          }}
        >
          <RadioGroup
            row
            value={type}
            onChange={(e) => setType(e.target.value)}
            sx={{
              mb: {
                xs: 3,
                md: 4,
              },
              gap: {
                xs: 1,
                md: 2,
              },
            }}
          >
            <FormControlLabel
              value="sayHi"
              control={
                <Radio
                  sx={{
                    color: "#191A23",
                    p: 0.5,
                    mr: 0.5,
                    "&.Mui-checked": {
                      color: "#191A23",
                    },
                    "&.Mui-checked::after": {
                      content: '""',
                      position: "absolute",
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      bgcolor: "#B9FF66",
                    },
                  }}
                />
              }
              label="Say Hi"
              sx={{
                "& .MuiFormControlLabel-label": {
                  fontSize: {
                    xs: "13px",
                    md: "14px",
                  },
                },
              }}
            />

            <FormControlLabel
              value="quote"
              control={
                <Radio
                  sx={{
                    color: "#191A23",
                    p: 0.5,
                    mr: 0.5,
                    "&.Mui-checked": {
                      color: "#191A23",
                    },
                  }}
                />
              }
              label="Get a Quote"
              sx={{
                "& .MuiFormControlLabel-label": {
                  fontSize: {
                    xs: "13px",
                    md: "14px",
                  },
                },
              }}
            />
          </RadioGroup>

          <Typography
            sx={{
              fontSize: "13px",
              mb: 0.7,
              color: "#191A23",
            }}
          >
            Name
          </Typography>

          <TextField
            fullWidth
            placeholder="Name"
            variant="outlined"
            sx={{
              mb: 2.5,
              "& .MuiOutlinedInput-root": {
                height: {
                  xs: "52px",
                  md: "46px",
                },
                borderRadius: "12px",
                bgcolor: "#fff",
                fontSize: "14px",
                "& fieldset": {
                  borderColor: "#191A23",
                },
              },
            }}
          />

          <Typography
            sx={{
              fontSize: "13px",
              mb: 0.7,
              color: "#191A23",
            }}
          >
            Email*
          </Typography>

          <TextField
            fullWidth
            placeholder="Email"
            variant="outlined"
            sx={{
              mb: 2.5,
              "& .MuiOutlinedInput-root": {
                height: {
                  xs: "52px",
                  md: "46px",
                },
                borderRadius: "12px",
                bgcolor: "#fff",
                fontSize: "14px",
                "& fieldset": {
                  borderColor: "#191A23",
                },
              },
            }}
          />

          <Typography
            sx={{
              fontSize: "13px",
              mb: 0.7,
              color: "#191A23",
            }}
          >
            Message*
          </Typography>

          <TextField
            fullWidth
            multiline
            rows={5}
            placeholder="Message"
            variant="outlined"
            sx={{
              mb: 3,
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                bgcolor: "#fff",
                fontSize: "14px",
                "& fieldset": {
                  borderColor: "#191A23",
                },
              },
            }}
          />

          <Button
            fullWidth
            variant="contained"
            sx={{
              height: {
                xs: "54px",
                md: "52px",
              },
              bgcolor: "#191A23",
              color: "#fff",
              borderRadius: "11px",
              textTransform: "none",
              fontSize: "15px",
              fontWeight: 400,
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#2b2c35",
                boxShadow: "none",
              },
            }}
          >
            Send Message
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default Contact;