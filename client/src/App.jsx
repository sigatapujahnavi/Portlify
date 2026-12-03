
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AuthLayout from "./components/layout/AuthLayout";
import ProtectedRoute from "./app/ProtectedRoute";
import PublicRoute from "./app/PublicRoute";

import SignupPage from "./features/auth/pages/SignupPage";
import VerifyEmailPage from "./features/auth/pages/VerifyEmailPage";
import LoginPage from "./features/auth/pages/LoginPage";
import ForgotPasswordPage from "./features/auth/pages/ForgotPasswordPage";
import ResetPasswordPage from "./features/auth/pages/ResetPasswordPage";

import DashboardLayout from "./features/dashboard/components/DashboardLayout";
import DashboardPage from "./features/dashboard/pages/DashboardPage";

import TemplateSelectionPage from "./features/templates/TemplateSelectionPage";
import PortfolioPreviewPage from "./features/portfolio/pages/PortfolioPreviewPage";


import MyPortfoliosPage from "./features/portfolio/pages/MyPortfoliosPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Authentication Routes */}
        <Route element={<PublicRoute />}>
          <Route element={<AuthLayout />}>
            <Route path="/" element={<Navigate to="/signup" replace />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/verify-email" element={<VerifyEmailPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
          </Route>
        </Route>

        {/* Protected Routes */}
       <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/templates" element={<TemplateSelectionPage />} />
            <Route path="/dashboard/portfolio/:portfolioId" element={<PortfolioPreviewPage />} />
            <Route path="/dashboard/portfolios" element={<MyPortfoliosPage />} />
          </Route>
        </Route>
          
       
      </Routes>
    </BrowserRouter>
  );
}

export default App;
