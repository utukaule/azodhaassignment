import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { setPayment, nextStep } from "../../store/slices/onboardingSlice";
import OnboardingLayout from "../../components/OnboardingLayout";

function Step3Payment() {
  const dispatch = useDispatch();
  const { payment } = useSelector((state) => state.onboarding);

  // local state
  const [formData, setFormData] = useState({
    cardNumber: payment.cardNumber || "",
    expiryDate: payment.expiryDate || "",
    cvv: payment.cvv || "",
  });

  const [errors, setErrors] = useState({});

  // handle input change
  const handleChange = (field, value) => {
    if (field === "cardNumber") {
      value = value.replace(/\D/g, "").slice(0, 19);
    }
    if (field === "expiryDate") {
      const v = value.replace(/\D/g, "");
      if (v.length >= 2) value = v.slice(0, 2) + "/" + v.slice(2, 4);
      else value = v;
    }
    if (field === "cvv") {
      value = value.replace(/\D/g, "").slice(0, 4);
    }

    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // simple validation
  const validate = () => {
    let temp = {};

    if (!formData.cardNumber) {
      temp.cardNumber = "Card number required";
    } else if (formData.cardNumber.length < 12) {
      temp.cardNumber = "Enter valid card number";
    }

    if (!formData.expiryDate) {
      temp.expiryDate = "Expiry required";
    }

    if (!formData.cvv) {
      temp.cvv = "CVV required";
    }

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  // next step
  const handleNext = () => {
    if (!validate()) return;

    dispatch(setPayment(formData));
    dispatch(nextStep());
  };

  const isValid =
    formData.cardNumber && formData.expiryDate && formData.cvv;

  return (
    <OnboardingLayout stepIndex={3} canGoNext={isValid} onNext={handleNext}>
      <Typography variant="h6" gutterBottom>
        Payment Information
      </Typography>

      <Typography variant="body2" sx={{ mb: 2 }}>
        Enter your card details. This is just for demo.
      </Typography>

      <TextField
        fullWidth
        label="Card Number"
        value={formData.cardNumber}
        onChange={(e) => handleChange("cardNumber", e.target.value)}
        error={Boolean(errors.cardNumber)}
        helperText={errors.cardNumber}
        margin="normal"
      />

      <TextField
        fullWidth
        label="Expiry (MM/YY)"
        value={formData.expiryDate}
        onChange={(e) => handleChange("expiryDate", e.target.value)}
        error={Boolean(errors.expiryDate)}
        helperText={errors.expiryDate}
        margin="normal"
      />

      <TextField
        fullWidth
        label="CVV"
        type="password"
        value={formData.cvv}
        onChange={(e) => handleChange("cvv", e.target.value)}
        error={Boolean(errors.cvv)}
        helperText={errors.cvv}
        margin="normal"
      />
    </OnboardingLayout>
  );
}

export default Step3Payment;