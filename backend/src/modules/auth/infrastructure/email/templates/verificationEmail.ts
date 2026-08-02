export function verificationEmailTemplate(otp: string): string {
  return `
    <div
      style="
        max-width:600px;
        margin:auto;
        padding:30px;
        font-family:Arial,sans-serif;
        text-align:center;
        border:1px solid #eee;
        border-radius:10px;
      "
    >
      <h2>Email Verification</h2>

      <p>Use the OTP below to verify your email address.</p>

      <h1
        style="
          letter-spacing:8px;
          color:#2563eb;
          font-size:42px;
        "
      >
        ${otp}
      </h1>

      <p>This OTP is valid for <strong>5 minutes</strong>.</p>

      <p>If you didn't request this email, you can safely ignore it.</p>
    </div>
  `;
}
