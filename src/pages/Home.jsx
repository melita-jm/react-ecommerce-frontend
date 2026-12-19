import * as React from "react";
import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import SwipeableViews from "react-swipeable-views";
import { Link } from "react-router-dom";
import { autoPlay } from "react-swipeable-views-utils";
import { Divider } from "@mui/material";
import PetsIcon from '@mui/icons-material/Pets';

const AutoPlaySwipeableViews = autoPlay(SwipeableViews);

const images = [
  {
    label: "San Francisco – Oakland Bay Bridge, United States",
    imgPath:
      "https://images.unsplash.com/photo-1581888227599-779811939961?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxjb2xsZWN0aW9uLXBhZ2V8MnwtQWhnQ0R6SHN6TXx8ZW58MHx8fHx8",
  },
  {
    label: "Bird",
    imgPath:
      "https://images.unsplash.com/photo-1583511655826-05700d52f4d9?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D",
  },
  {
    label: "Bali, Indonesia",
    imgPath:
      "https://images.unsplash.com/photo-1598134493179-51332e56807f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHBldCUyMGZvb2R8ZW58MHx8MHx8fDA%3D",
  },
  {
    label: "Goč, Serbia",
    imgPath:
      "https://images.unsplash.com/photo-1601758174609-3a789c37dfa8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8",
  },
];

function Home() {

  const theme = useTheme();
  const [activeStep, setActiveStep] = React.useState(0);

  const handleStepChange = (step) => {
    setActiveStep(step);
  };

  return (

    // Responsive main container
    <Box
      sx={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        boxSizing: "border-box"
      }}
    >

      {/* Responsive image slideshow */}
      <Box
        sx={{
          width: "100%"
        }}
      >

        <AutoPlaySwipeableViews
          axis={theme.direction === "rtl" ? "x-reverse" : "x"}
          index={activeStep}
          onChangeIndex={handleStepChange}
          enableMouseEvents
        >

          {images.map((step, index) => (

            <div key={step.label}>

              {Math.abs(activeStep - index) <= 2 ? (

                <Box
                  component="img"
                  sx={{
                    height: {
                      xs: "calc(100vh - 56px)",
                      sm: "calc(100vh - 64px)",
                      md: "calc(100vh - 64px)"
                    },

                    // Better viewport support on mobile browsers
                    "@supports (height: 100svh)": {
                      height: {
                        xs: "calc(100svh - 56px)",
                        sm: "calc(100svh - 64px)",
                        md: "calc(100svh - 64px)"
                      }
                    },

                    minHeight: {
                      xs: "350px",
                      sm: "400px",
                      md: "400px"
                    },

                    display: "block",
                    overflow: "hidden",
                    width: "100%",
                    objectFit: "fill"
                  }}
                  src={step.imgPath}
                  alt={step.label}
                />

              ) : null}

            </div>

          ))}

        </AutoPlaySwipeableViews>

      </Box>

      {/* Responsive text positioning */}
      <Box
        sx={{
          position: "absolute",

          top: {
            xs: "18%",
            sm: "20%",
            md: "22%"
          },

          right: {
            xs: "5%",
            sm: "6%",
            md: "8%"
          },

          maxWidth: {
            xs: "90%",
            sm: "85%",
            md: "80%"
          },

          zIndex: 1,
          display: "flex",
          flexDirection: "column"
        }}
      >

        {/* Responsive PawPalace heading */}
        <Box
          sx={{
            fontSize: {
              xs: "32px",
              sm: "45px",
              md: "60px"
            },

            fontFamily: "'Comic Sans MS', cursive",

            letterSpacing: {
              xs: "1px",
              sm: "1.5px",
              md: "2px"
            },

            overflowWrap: "break-word"
          }}
        >

          <span style={{ color: "blue" }}>
            Paw
          </span>

          <span style={{ color: "white" }}>
            Palace
          </span>

        </Box>

        <Divider
          sx={{
            color: "blue",
            height: {
              xs: "5px",
              sm: "8px",
              md: "10px"
            }
          }}
        />

        {/* Responsive Everything text and paw icon */}
        <Box
          sx={{
            fontSize: {
              xs: "20px",
              sm: "26px",
              md: "32px"
            },

            color: "white",

            marginTop: {
              xs: "10px",
              sm: "12px",
              md: "15px"
            },

            display: "flex",
            alignItems: "center"
          }}
        >

          Everything

          <PetsIcon
            sx={{
              marginLeft: {
                xs: 1,
                sm: 1.5,
                md: 1.5
              },

              color: "blue",

              fontSize: {
                xs: "20px",
                sm: "26px",
                md: "32px"
              }
            }}
          />

        </Box>

        {/* Responsive Your Pet Needs text */}
        <Box
          sx={{
            fontSize: {
              xs: "22px",
              sm: "30px",
              md: "36px"
            },

            marginTop: "5px",
            color: "blue"
          }}
        >

          Your Pet Needs

        </Box>

        {/* Responsive Shop Now button */}
        <Button
          variant="outlined"
          size="large"
          component={Link}
          to="/register"

          sx={{
            marginTop: {
              xs: "15px",
              sm: "18px",
              md: "20px"
            },

            width: {
              xs: "150px",
              sm: "200px",
              md: "240px"
            },

            maxWidth: "100%",

            fontSize: {
              xs: "14px",
              sm: "16px",
              md: "18px"
            },

            fontWeight: "bold",

            padding: {
              xs: "8px",
              sm: "9px",
              md: "10px"
            },

            borderColor: "white",
            color: "white",
            textDecoration: "none",

            "&:hover": {
              borderColor: "white",
              backgroundColor: "rgba(255, 255, 255, 0.43)"
            }
          }}
        >

          Shop Now

        </Button>

      </Box>

    </Box>
  );
}

export default Home;