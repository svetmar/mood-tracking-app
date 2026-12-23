import { Route, Routes } from "react-router-dom";
import { DashboardPage, LoginPage, SignUpPage, OnboardingPage } from "../pages";
import { AuthLayout } from "../layouts";

function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
      </Route>
    </Routes>
  );
}

export default App;
