
import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";

import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import { verifyEmailOtp } from "../../../services/auth.api";

function VerifyEmailPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await verifyEmailOtp({ email, otp });
      navigate("/login", { replace: true });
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
          Signup details not found. Please register again.
        </p>
        <Link
          to="/signup"
          className="mt-4 inline-block font-semibold text-portlify-text"
        >
          Go to Signup
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-portlify-text">
          Verify your email
        </h1>
        <p className="mt-2 text-sm leading-6 text-portlify-muted">
          We've sent a 6-digit verification code to{" "}
          <span className="font-semibold text-portlify-text">
            {email}
          </span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Verification Code"
          name="otp"
          placeholder="Enter 6-digit OTP"
          value={otp}
          onChange={(e) =>
            setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
          }
          required
          inputMode="numeric"
          maxLength={6}
        />

        {error && (
          <p className="text-sm text-red-500">{error}</p>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={loading || otp.length !== 6}
        >
          {loading ? "Verifying..." : "Verify Email"}
        </Button>
      </form>
    </div>
  );
}

export default VerifyEmailPage;
