import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { store } from './store';

import Login from './pages/Login';
import Home from './pages/Home';
import Step1PersonalProfile from './pages/onboarding/Step1PersonalProfile';
import Step2FavoriteSongs from './pages/onboarding/Step2FavoriteSongs';
import Step3Payment from './pages/onboarding/Step3Payment';
import Step4Success from './pages/onboarding/Step4Success';

const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
  },
});

/* Render onboarding step based on Redux state */
function Onboarding() {
const currentStep = useSelector((state) => state.onboarding.currentStep);

  if (currentStep === 1) return <Step1PersonalProfile />;
  if (currentStep === 2) return <Step2FavoriteSongs />;
  if (currentStep === 3) return <Step3Payment />;
  if (currentStep === 4) return <Step4Success />;

  return <Step1PersonalProfile />;
}

/* Protect routes */
function ProtectedRoute({ children }) {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />

        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />

            <Route
              path="/onboarding"
              element={
                <ProtectedRoute>
                  <Onboarding />
                </ProtectedRoute>
              }
            />

            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>

      </ThemeProvider>
    </Provider>
  );
}

export default App;