// store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import authReducer, { AuthState } from './slices/authSlice';
import onboardingReducer, { OnboardingState } from './slices/onboardingSlice';

export interface RootStateType {
  auth: AuthState;
  onboarding: OnboardingState;
}

/* Load state from localStorage */
function loadFromLocalStorage(): Partial<RootStateType> | undefined {
  try {
    const data = localStorage.getItem('appState');
    if (data) return JSON.parse(data) as Partial<RootStateType>;
  } catch (error) {
    console.log('Error loading state', error);
  }
  return undefined;
}

/* Save state to localStorage */
function saveToLocalStorage(state: RootStateType) {
  try {
    localStorage.setItem('appState', JSON.stringify(state));
  } catch (error) {
    console.log('Error saving state', error);
  }
}

/* Merge localStorage with default initialState */
const persistedState = loadFromLocalStorage();

export const store = configureStore({
  reducer: {
    auth: authReducer,
    onboarding: onboardingReducer,
  },
  preloadedState: {
    auth: {
      ...authReducer(undefined, { type: '' }), // default initial state
      ...(persistedState?.auth || {}),
    },
    onboarding: {
      ...onboardingReducer(undefined, { type: '' }), // default initial state
      ...(persistedState?.onboarding || {}),
    },
  },
});

store.subscribe(() => {
  saveToLocalStorage({
    auth: store.getState().auth,
    onboarding: store.getState().onboarding,
  });
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;