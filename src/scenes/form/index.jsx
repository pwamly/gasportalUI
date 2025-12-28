import { Box } from "@mui/material";
import Header from "../../components/Header";
import { useState } from "react";
import OwnerForm from "./ownerdetails";
import Inspectiontype from "./insectionType"; // example next step

const Form = () => {
  const [step, setStep] = useState(0);

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  return (
    <Box m="20px">
      <Header title="CREATE USER" subtitle="Create a New User Profile" />

      {step === 0 && <OwnerForm nextStep={nextStep} />}
      {step === 1 && <Inspectiontype nextStep={nextStep} prevStep={prevStep} />}
      {/* more steps later */}
    </Box>
  );
};

export default Form;