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
  const maxSteps = images.length;

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleStepChange = (step) => {
    setActiveStep(step);
  };
  return (
    <div>
      <div sx={{ maxWidth: 1520, flexGrow: 1, position: "relative" }}>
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
                    height: 650,
                    display: "block",
                    maxWidth: 1520,
                    overflow: "hidden",
                    width: "100%",
                  }}
                  src={step.imgPath}
                  alt={step.label}
                />
              ) : null}
            </div>
          ))}
        </AutoPlaySwipeableViews>
      </div>
      <div
        style={{
          position: "absolute",
          top: 210,
          left: 1220,
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ fontSize: "33px", fontFamily: 'Comic Sans MS' ,letterSpacing: '2px'}}>
          <span style={{ color: "blue" }}>Paw</span>
          <span style={{ color: "white" }}>Palace</span>
        </div>
        <Divider sx={{ color: "blue", height: "10px" }}></Divider>
        <div style={{ fontSize: "20px", color: "white", marginTop: "10px" }}>
          Everything <PetsIcon sx={{marginLeft:0.9, color:'blue'}}  />
        </div>
        <div style={{ fontSize: "22px", marginTop: "5px", color: "blue" }}>
          Your Pet Needs
        </div>
        <Button
          variant="outlined"
          size="small"
          sx={{ marginTop: "10px", width: "150px" }}
        >
          <Link style={{ textDecoration: "none" }} to={"/register"}>
            Shop Now
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default Home;
