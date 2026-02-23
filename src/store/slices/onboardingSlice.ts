import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentStep: 1,
  isComplete: false,
  profile: {
    name: '',
    age: '',
    email: '',
    profilePicture: null,
  },
  songs: [],
  payment: {
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  },
};

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    setStep: (state, action) => {
      state.currentStep = action.payload;
    },

    nextStep: (state) => {
      if (state.currentStep < 4) {
        state.currentStep += 1;
      }
    },

    prevStep: (state) => {
      if (state.currentStep > 1) {
        state.currentStep -= 1;
      }
    },

    setProfile: (state, action) => {
      state.profile = {
        ...state.profile,
        ...action.payload,
      };
    },

    setSongs: (state, action) => {
      state.songs = action.payload;
    },

    setPayment: (state, action) => {
      state.payment = {
        ...state.payment,
        ...action.payload,
      };
    },

    completeOnboarding: (state) => {
      state.isComplete = true;
    },

    resetOnboarding: () => {
      return initialState;
    },
  },
});

export const {
  setStep,
  nextStep,
  prevStep,
  setProfile,
  setSongs,
  setPayment,
  completeOnboarding,
  resetOnboarding,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;