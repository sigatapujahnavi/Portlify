
import { useNavigate } from "react-router-dom";
import { LogOut, UserRound } from "lucide-react";

function Topbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <header className="flex items-center justify-between border-b border-portlify-border bg-white px-6 py-4">
      <div>
        <p className="text-sm text-portlify-muted">Welcome back</p>
        <p className="font-semibold text-portlify-text">
          {user.full_name || "User"}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-portlify-text">
          <UserRound size={18} />
          {user.full_name || "User"}
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-portlify-muted transition hover:bg-portlify-cyan hover:text-portlify-text"
        >
          <LogOut size={17} />
          Logout
        </button>
      </div>
    </header>
  );
}

export default Topbar;
