import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

import { getAllTemplates } from "../../services/template.api";
import { getToken, removeToken } from "../../utils/auth";

function AdminProtectedRoute() {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const verifyAdmin = async () => {
      if (!getToken()) {
        setChecking(false);
        return;
      }

      try {
        await getAllTemplates();
        setIsAuthorized(true);
      } catch {
        removeToken();
      } finally {
        setChecking(false);
      }
    };

    verifyAdmin();
  }, []);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center text-slate-500">
        Verifying admin access...
      </div>
    );
  }

  if (!isAuthorized) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default AdminProtectedRoute;