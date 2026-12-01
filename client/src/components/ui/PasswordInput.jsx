
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Input from "./Input";

function PasswordInput({ label = "Password", ...props }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      <Input
        {...props}
        label={label}
        type={showPassword ? "text" : "password"}
        className={`pr-12 ${props.className || ""}`}
      />

      <button
        type="button"
        onClick={() => setShowPassword((prev) => !prev)}
        className="absolute right-4 top-[38px] text-portlify-muted hover:text-portlify-text"
        aria-label={showPassword ? "Hide password" : "Show password"}
      >
        {showPassword ? (
          <EyeOff size={18} />
        ) : (
          <Eye size={18} />
        )}
      </button>
    </div>
  );
}

export default PasswordInput;
