
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import PasswordInput from "../../../components/ui/PasswordInput";
import { resetPassword } from "../../../services/auth.api";

function ResetPasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const [formData, setFormData] = useState({
    otp: "",
    new_password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await resetPassword({
        email,
        ...formData,
      });

      navigate("/login", {
        replace: true,
        state: { email },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!email) {
    return (
      <div className="text-center">
        <p className="text-portlify-text">
          Reset session not found. Please request a new OTP.
        </p>
        <Link
          to="/forgot-password"
          className="mt-4 inline-block font-semibold text-portlify-text"
        >
          Request Reset OTP
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-portlify-text">
          Reset your password
        </h1>
        <p className="mt-2 text-sm leading-6 text-portlify-muted">
          Enter the 6-digit OTP sent to{" "}
          <span className="font-semibold text-portlify-text">
            {email}
          </span>{" "}
          and choose a new password.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Reset OTP"
          name="otp"
          placeholder="Enter 6-digit OTP"
          value={formData.otp}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              otp: e.target.value.replace(/\D/g, "").slice(0, 6),
            }))
          }
          required
          inputMode="numeric"
          maxLength={6}
        />

        <PasswordInput
          label="New Password"
          name="new_password"
          placeholder="Enter your new password"
          value={formData.new_password}
          onChange={handleChange}
          required
          minLength={8}
          maxLength={100}
        />

        {error && (
          <p className="text-sm text-red-500">{error}</p>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={loading || formData.otp.length !== 6}
        >
          {loading ? "Resetting..." : "Reset Password"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-portlify-muted">
        Remember your password?{" "}
        <Link
          to="/login"
          className="font-semibold text-portlify-text hover:text-portlify-aqua-hover"
        >
          Back to Login
        </Link>
      </p>
    </div>
  );
}

export default ResetPasswordPage;
