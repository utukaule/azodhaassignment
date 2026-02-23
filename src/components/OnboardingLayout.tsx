import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { nextStep, prevStep } from "../store/slices/onboardingSlice";

const steps = ["Personal Profile", "Favorite Songs", "Payment", "Success"];

function OnboardingLayout(props) {
  const { children, stepIndex, canGoNext = true, onNext, hideNav = false } = props;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const currentStep = useSelector((state) => state.onboarding.currentStep);

  const handleNext = () => {
    if (onNext) {
      onNext();
    } else {
      dispatch(nextStep());
    }
  };

  const handleBack = () => {
    if (currentStep <= 1) {
      navigate("/onboarding");
    } else {
      dispatch(prevStep());
    }
  };

  return (
   <Box
  sx={{
    position: "fixed",       
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  }}
>
      <Paper
        sx={{
          width: "100%",
          maxWidth: 600,
          p: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          
        }}
        elevation={3}
      >
        <Typography variant="h5" gutterBottom>
          Onboarding Process
        </Typography>

        <Stepper
          activeStep={stepIndex - 1}
          sx={{ width: "100%", marginBottom: 3 }}
        >
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Box sx={{ width: "100%" }}>{children}</Box>

        {!hideNav && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              mt: 3,
            }}
          >
            <Button onClick={handleBack} disabled={currentStep <= 1}>
              Back
            </Button>

            <Button
              variant="contained"
              onClick={handleNext}
              disabled={!canGoNext}
            >
              {currentStep === 4 ? "Finish" : "Next"}
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
}

export default OnboardingLayout;