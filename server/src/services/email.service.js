export const sendOtpEmail = async (email, otp) => {
  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': process.env.BREVO_API_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sender: {
        name: 'Portlify',
        email: 'portlify.team@gmail.com',
      },
      to: [{ email }],
      subject: 'Your Portlify Email Verification Code',
      htmlContent: `
  <div style="background-color: #f4f6f9; padding: 40px 15px; font-family: Arial, sans-serif;">
    <div style="max-width: 520px; margin: auto; background: #ffffff; border-radius: 12px; overflow: hidden;">

      <div style="background-color: #2563eb; padding: 28px; text-align: center;">
        <h1 style="color: #ffffff; margin: 0; font-size: 30px;">
          Portlify
        </h1>
        <p style="color: #dbeafe; margin: 8px 0 0; font-size: 14px;">
          Your Portfolio. Your Identity.
        </p>
      </div>

      <div style="padding: 35px 30px; color: #333333;">
        <h2 style="font-size: 22px; margin-top: 0;">
          Welcome to Portlify!
        </h2>

        <p style="font-size: 15px; line-height: 1.7; color: #555555;">
          Create your professional online presence with Portlify.
          Build, customize, and share your portfolio with the world.
        </p>

        <p style="font-size: 15px; line-height: 1.7; color: #555555;">
          To complete your registration, please verify your email address
          using the verification code below.
        </p>

        <div style="background-color: #eff6ff; border: 1px solid #bfdbfe;
                    border-radius: 10px; padding: 22px; text-align: center;
                    margin: 28px 0;">
          <p style="font-size: 13px; color: #64748b; margin: 0 0 12px;">
            YOUR VERIFICATION CODE
          </p>

          <h1 style="font-size: 34px; letter-spacing: 9px;
                     color: #2563eb; margin: 0;">
            ${otp}
          </h1>
        </div>

        <p style="font-size: 14px; color: #555555; line-height: 1.6;">
          This verification code is valid for <strong>10 minutes</strong>.
          Please do not share this code with anyone.
        </p>

        <p style="font-size: 14px; color: #555555; line-height: 1.6;">
          If you did not create a Portlify account, you can safely ignore
          this email.
        </p>
      </div>

      <div style="background-color: #f8fafc; padding: 20px;
                  text-align: center; border-top: 1px solid #e5e7eb;">
        <p style="font-size: 13px; color: #64748b; margin: 0;">
          Thank you for choosing Portlify!
        </p>
        <p style="font-size: 12px; color: #94a3b8; margin: 8px 0 0;">
          © 2026 Portlify. All rights reserved.
        </p>
      </div>

    </div>
  </div>
`,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to send verification email');
  }
};


export const sendPasswordResetEmail = async (email, otp) => {
  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': process.env.BREVO_API_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sender: {
        name: 'Portlify',
        email: 'portlify.team@gmail.com',
      },
      to: [{ email }],
      subject: 'Reset Your Portlify Password',
      htmlContent: `
        <div style="background-color: #f4f6f9; padding: 40px 15px;
                    font-family: Arial, sans-serif;">
          <div style="max-width: 520px; margin: auto; background: #ffffff;
                      border-radius: 12px; overflow: hidden;">

            <div style="background-color: #2563eb; padding: 28px;
                        text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 30px;">
                Portlify
              </h1>
              <p style="color: #dbeafe; margin: 8px 0 0;">
                Your Portfolio. Your Identity.
              </p>
            </div>

            <div style="padding: 35px 30px; color: #333333;">
              <h2>Reset Your Password</h2>

              <p style="font-size: 15px; line-height: 1.7; color: #555;">
                We received a request to reset your Portlify account password.
                Use the verification code below to continue.
              </p>

              <div style="background: #eff6ff; border: 1px solid #bfdbfe;
                          border-radius: 10px; padding: 20px;
                          text-align: center; margin: 25px 0;">
                <p style="font-size: 13px; color: #64748b;">
                  YOUR PASSWORD RESET OTP
                </p>
                <div style="font-size: 34px; font-weight: bold;
                            letter-spacing: 9px; color: #2563eb;
                            text-align: center; padding: 20px;">
                  ${otp}
                </div>
              </div>

              <p style="font-size: 14px; color: #555; line-height: 1.7;">
                This OTP is valid for <strong>10 minutes</strong>.
                Do not share it with anyone.
              </p>

              <p style="font-size: 14px; color: #555; line-height: 1.7;">
                If you did not request a password reset, please ignore
                this email. Your current password will remain unchanged.
              </p>
            </div>

            <div style="background: #f8fafc; padding: 20px;
                        text-align: center;">
              <p style="font-size: 13px; color: #64748b;">
                Thank you for choosing Portlify!
              </p>
              <p style="font-size: 12px; color: #94a3b8;">
                © 2026 Portlify. All rights reserved.
              </p>
            </div>

          </div>
        </div>
      `,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to send password reset email');
  }
};
