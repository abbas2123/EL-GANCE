import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import signupPortrait from "@/assets/Auth/signup_portrait.png";

export default function SignUpForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);

  // API state
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [verificationSuccess, setVerificationSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!agreeTerms) {
      setErrorMessage("Please agree to the Terms of Service and Privacy Policy.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:3000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: fullName,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setErrorMessage(data.message || "Signup failed. Please check your inputs.");
        return;
      }

      setIsOtpSent(true);
    } catch (err) {
      console.error("Signup error:", err);
      setErrorMessage("Could not connect to backend server. Make sure backend is running on port 3000.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (otpCode.trim().length !== 4) {
      setErrorMessage("Please enter the 4-digit code sent to your email.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:3000/api/auth/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          otp: otpCode.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setErrorMessage(data.message || "OTP verification failed.");
        return;
      }

      // Store JWT Access Token
      if (data.tokens?.accessToken) {
        localStorage.setItem("accessToken", data.tokens.accessToken);
        localStorage.setItem("refreshToken", data.tokens.refreshToken);
      }

      setVerificationSuccess(true);
    } catch (err) {
      console.error("OTP verification error:", err);
      setErrorMessage("Could not verify OTP code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center min-h-[calc(100vh-7rem)] py-8 lg:py-12">
      {/* Left Column: Editorial Image Card */}
      <div className="lg:col-span-6 xl:col-span-6 flex justify-center">
        <div className="relative w-full max-w-lg lg:max-w-none aspect-[3/4] sm:aspect-[4/5] overflow-hidden rounded-2xl lg:rounded-3xl shadow-xl group">
          <img
            src={signupPortrait}
            alt="Curated for the Discerning"
            className="w-full h-full object-cover object-center filter contrast-[1.02] group-hover:scale-102 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-10 text-white">
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-white/70 block mb-1">
              ESTABLISHED MMXXIV
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-medium tracking-tight text-white leading-tight">
              Curated for the Discerning.
            </h2>
            <p className="text-sm font-light text-white/80 mt-2 tracking-wide">
              Experience the art of intentional living.
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Sign Up Form Container */}
      <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center max-w-lg mx-auto lg:max-w-none lg:mx-0 w-full px-2 sm:px-4">
        <div className="max-w-md w-full mx-auto lg:mx-0">

          {/* Verification Success State */}
          {verificationSuccess ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 text-center space-y-4 shadow-sm">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                ✓
              </div>
              <h2 className="text-2xl font-heading font-medium text-emerald-950">Welcome to ELÉGANCE</h2>
              <p className="text-sm text-emerald-800 font-light leading-relaxed">
                Your email has been verified and your account is active. You are now authenticated with JWT.
              </p>
              <Link
                to="/"
                className="inline-block w-full bg-black text-white text-xs uppercase tracking-[0.2em] font-semibold py-3.5 rounded-md hover:bg-black/90 transition-colors shadow-md mt-2"
              >
                EXPLORE COLLECTIONS
              </Link>
            </div>
          ) : isOtpSent ? (
            /* OTP Step State */
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-heading font-medium tracking-tight text-primary leading-none">
                  Verify Email.
                </h1>
                <p className="text-sm font-light text-secondary/80 mt-3 leading-relaxed">
                  We've sent a 4-digit verification code to{" "}
                  <span className="font-semibold text-primary">{email}</span>.
                </p>
              </div>

              {errorMessage && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-4 py-3 rounded-md">
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleVerifyOtp} className="space-y-5">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-secondary/90 mb-2">
                    VERIFICATION CODE
                  </label>
                  <input
                    type="text"
                    maxLength={4}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="Enter 4-digit OTP"
                    required
                    disabled={loading}
                    className="w-full bg-white border border-outline-variant/80 rounded-md px-4 py-3.5 text-center tracking-[0.5em] text-lg font-mono text-primary placeholder:text-secondary/40 placeholder:tracking-normal placeholder:font-sans placeholder:text-sm focus:outline-none focus:border-primary transition-colors shadow-sm disabled:opacity-50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-black text-white text-xs uppercase tracking-[0.2em] font-semibold py-4 rounded-md hover:bg-black/90 active:scale-[0.99] transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>VERIFYING...</span>
                    </>
                  ) : (
                    "VERIFY & COMPLETE SIGNUP"
                  )}
                </button>
              </form>

              <button
                type="button"
                onClick={() => setIsOtpSent(false)}
                className="text-xs text-secondary/70 hover:text-primary transition-colors block text-center w-full"
              >
                ← Back to signup form
              </button>
            </div>
          ) : (
            /* Signup Form State */
            <>
              <h1 className="text-4xl sm:text-5xl font-heading font-medium tracking-tight text-primary leading-none">
                Join Us.
              </h1>
              <p className="text-sm sm:text-base font-light text-secondary/80 mt-3 mb-8 leading-relaxed">
                Create an account to access exclusive collections and early editorial releases.
              </p>

              {errorMessage && (
                <div className="mb-6 bg-red-50 border border-red-200 text-red-700 text-xs px-4 py-3 rounded-md">
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-secondary/90 mb-2">
                    FULL NAME
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                    required
                    disabled={loading}
                    className="w-full bg-white border border-outline-variant/80 rounded-md px-4 py-3.5 text-sm text-primary placeholder:text-secondary/40 focus:outline-none focus:border-primary transition-colors shadow-sm disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-secondary/90 mb-2">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hello@elegance.com"
                    required
                    disabled={loading}
                    className="w-full bg-white border border-outline-variant/80 rounded-md px-4 py-3.5 text-sm text-primary placeholder:text-secondary/40 focus:outline-none focus:border-primary transition-colors shadow-sm disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-secondary/90 mb-2">
                    PASSWORD
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    disabled={loading}
                    className="w-full bg-white border border-outline-variant/80 rounded-md px-4 py-3.5 text-sm text-primary placeholder:text-secondary/40 focus:outline-none focus:border-primary transition-colors shadow-sm disabled:opacity-50"
                  />
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <input
                    type="checkbox"
                    id="agreeTerms"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    required
                    disabled={loading}
                    className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-0 cursor-pointer accent-primary"
                  />
                  <label htmlFor="agreeTerms" className="text-xs font-light text-secondary/80 cursor-pointer select-none">
                    I agree to the{" "}
                    <Link to="/terms" className="underline text-primary hover:opacity-75 transition-opacity font-normal">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link to="/privacy" className="underline text-primary hover:opacity-75 transition-opacity font-normal">
                      Privacy Policy
                    </Link>
                    .
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-black text-white text-xs uppercase tracking-[0.2em] font-semibold py-4 rounded-md hover:bg-black/90 active:scale-[0.99] transition-all shadow-md mt-2 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>CREATING ACCOUNT...</span>
                    </>
                  ) : (
                    "CREATE ACCOUNT"
                  )}
                </button>
              </form>

              <div className="relative my-7 text-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-outline-variant/60" />
                </div>
                <span className="relative bg-background px-4 text-[10px] uppercase tracking-[0.2em] font-medium text-secondary/60">
                  OR SIGN UP WITH
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  className="flex items-center justify-center gap-2.5 bg-white border border-outline-variant/80 py-3.5 px-4 rounded-md hover:bg-surface-variant/40 transition-colors text-xs font-medium tracking-wider text-primary shadow-sm"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>GOOGLE</span>
                </button>

                <button
                  type="button"
                  className="flex items-center justify-center gap-2 bg-white border border-outline-variant/80 py-3.5 px-4 rounded-md hover:bg-surface-variant/40 transition-colors text-xs font-medium tracking-wider text-primary shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current text-primary" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.66-.8 1.11-1.92.99-3.04-.96.04-2.13.64-2.82 1.44-.61.71-1.15 1.86-1.01 2.96 1.08.08 2.18-.55 2.84-1.36z" />
                  </svg>
                  <span>APPLE</span>
                </button>
              </div>

              <div className="mt-8 text-center text-xs font-light text-secondary/80">
                Already a member?{" "}
                <Link to="/login" className="font-semibold text-primary hover:underline ml-1">
                  Sign in
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
