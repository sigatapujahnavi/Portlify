
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import { requestPasswordReset } from "../../../services/auth.api";

function ForgotPasswordPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await requestPasswordReset({ email });

      navigate("/reset-password", {
        state: { email },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-portlify-text">
          Forgot password?
        </h1>
        <p className="mt-2 text-sm leading-6 text-portlify-muted">
          Enter your registered email address. If an account exists,
          we'll send you a password reset OTP.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Email Address"
          name="email"
          type="email"
          placeholder="Enter your registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {error && (
          <p className="text-sm text-red-500">{error}</p>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send Reset OTP"}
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

export default ForgotPasswordPage;
