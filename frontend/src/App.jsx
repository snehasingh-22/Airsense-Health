import {AirProvider} from "./context/AirContext";
import {ProfileProvider} from "./context/ProfileContext";
import {HealthModules} from "./pages/HealthModules";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Context Providers
import { AuthProvider } from "./context/AuthContext";
import { WeatherProvider } from "./context/WeatherContext";

// Pages
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import VerifyEmail from "./pages/VerifyEmail";
import Dashboard from "./pages/Dashboard";
import HealthProfile from "./pages/HealthProfile";
import Weather from "./pages/Weather";

// Protected Route
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <WeatherProvider><AirProvider><ProfileProvider>

          <Routes>

            {/* Public Routes */}

            <Route
              path="/"
              element={<LandingPage />}
            />

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/register"
              element={<Register />}
            />

            <Route
              path="/forgot-password"
              element={<ForgotPassword />}
            />

            <Route
              path="/verify-email"
              element={<VerifyEmail />}
            />

            {/* Protected Dashboard Route */}

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            {/* Protected Health Profile Route */}

            <Route
              path="/health-profile"
              element={
                <ProtectedRoute>
                  <HealthProfile />
                </ProtectedRoute>
              }
            />

            {/* Protected Weather Route */}

            <Route
              path="/weather"
              element={
                <ProtectedRoute>
                  <Weather />
                </ProtectedRoute>
              }
            />

            <Route path="/air-quality" element={<ProtectedRoute><HealthModules key="air" kind="air" /></ProtectedRoute>} />
<Route path="/risk-analysis" element={<ProtectedRoute><HealthModules key="risk" kind="risk" /></ProtectedRoute>} />
<Route path="/symptom-checker" element={<ProtectedRoute><HealthModules key="symptoms" kind="symptoms" /></ProtectedRoute>} />
<Route path="/home-remedies" element={<ProtectedRoute><HealthModules key="remedies" kind="remedies" /></ProtectedRoute>} />
<Route path="/climate-adaptation" element={<ProtectedRoute><HealthModules key="adaptation" kind="adaptation" /></ProtectedRoute>} />
<Route path="/notifications" element={<ProtectedRoute><HealthModules key="notifications" kind="notifications" /></ProtectedRoute>} />
<Route path="/health-history" element={<ProtectedRoute><HealthModules key="history" kind="history" /></ProtectedRoute>} />
<Route path="/settings" element={<ProtectedRoute><HealthModules key="settings" kind="settings" /></ProtectedRoute>} />

            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />

          </Routes>

        </ProfileProvider></AirProvider></WeatherProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
