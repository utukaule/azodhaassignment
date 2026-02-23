import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import onboardingReducer from './slices/onboardingSlice';

/* Load state from localStorage */
function loadFromLocalStorage() {
  try {
    const data = localStorage.getItem('appState');
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.log('Error loading state', error);
  }
  return undefined;
}

/* Save state to localStorage */
function saveToLocalStorage(state: any) {
  try {
    localStorage.setItem('appState', JSON.stringify(state));
  } catch (error) {
    console.log('Error saving state', error);
  }
}

export const store = configureStore({
  reducer: {
    auth: authReducer,
    onboarding: onboardingReducer,
  },
  preloadedState: loadFromLocalStorage(),
});

/* Subscribe to store and save changes */
store.subscribe(() => {
  saveToLocalStorage({
    auth: store.getState().auth,
    onboarding: store.getState().onboarding,
  });
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;