// store/slices/onboardingSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Profile {
  name: string;
  age: string;
  email: string;
  profilePicture: string | null;
}

interface Song {
  id: string;
  title: string;
  artist: string;
}

interface Payment {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}

export interface OnboardingState {
  currentStep: number;
  isComplete: boolean;
  profile: Profile;
  songs: Song[];
  payment: Payment;
}

const initialState: OnboardingState = {
  currentStep: 1,
  isComplete: false,
  profile: { name: '', age: '', email: '', profilePicture: null },
  songs: [],
  payment: { cardNumber: '', expiryDate: '', cvv: '' },
};

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    setStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    nextStep: (state) => {
      if (state.currentStep < 4) state.currentStep += 1;
    },
    prevStep: (state) => {
      if (state.currentStep > 1) state.currentStep -= 1;
    },
    setProfile: (state, action: PayloadAction<Partial<Profile>>) => {
      state.profile = { ...state.profile, ...action.payload };
    },
    setSongs: (state, action: PayloadAction<Song[]>) => {
      state.songs = action.payload;
    },
    setPayment: (state, action: PayloadAction<Partial<Payment>>) => {
      state.payment = { ...state.payment, ...action.payload };
    },
    completeOnboarding: (state) => {
      state.isComplete = true;
    },
    resetOnboarding: () => initialState,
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