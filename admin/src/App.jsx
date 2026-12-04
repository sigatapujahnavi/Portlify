import { Navigate, Route, Routes } from "react-router-dom";

import AdminLoginPage from "./features/auth/AdminLoginPage";
import AdminProtectedRoute from "./app/routes/AdminProtectedRoute";
import AdminLayout from "./components/layout/AdminLayout";
import AdminDashboardPage from "./features/dashboard/AdminDashboardPage";
import TemplateManagementPage from "./features/templates/TemplateManagementPage";





function UserManagementPage() {
  return <h1>User Management</h1>;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<AdminLoginPage />} />

      <Route element={<AdminProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<AdminDashboardPage />} />

          <Route
            path="/dashboard/templates"
            element={<TemplateManagementPage />}
          />

          <Route
            path="/dashboard/users"
            element={<UserManagementPage />}
          />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;