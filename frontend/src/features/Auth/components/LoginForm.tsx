import { useState, type FormEvent } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import signupPortrait from "@/assets/Auth/signup_portrait.png";
import toast from "react-hot-toast";
import { authService } from "@/features/Auth/services/authService";

export default function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/shop";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);

    try {
      const { data } = await authService.login({ email, password });

      if (!data.success) {
        setErrorMessage(data.message || "Invalid email or password.");
        return;
      }

      if (data.tokens?.accessToken) {
        localStorage.setItem("accessToken", data.tokens.accessToken);
        localStorage.setItem("refreshToken", data.tokens.refreshToken ?? "");
      }

      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      toast.success("Authentication successful");
      navigate(redirectTo, { replace: true });
    } catch (err) {
      console.error("Login error:", err);
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Could not connect to server. Make sure the backend is running on port 3000.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center min-h-[calc(100vh-7rem)] py-8 lg:py-12">
      {/* Left Column: Editorial Image */}
      <div className="lg:col-span-6 xl:col-span-6 flex justify-center">
        <div className="relative w-full max-w-lg lg:max-w-none aspect-[3/4] sm:aspect-[4/5] overflow-hidden rounded-2xl lg:rounded-3xl shadow-xl group">
          <img
            src={signupPortrait}
            alt="ELÉGANCE Member Access"
            className="w-full h-full object-cover object-center filter contrast-[1.02] group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-10 text-white">
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-white/70 block mb-1">
              PRIVATE CIRCLE MEMBER
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-medium tracking-tight text-white leading-tight">
              Welcome Back.
            </h2>
            <p className="text-sm font-light text-white/80 mt-2 tracking-wide">
              Access your curated collections and exclusive member privileges.
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Login Form */}
      <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center max-w-lg mx-auto lg:max-w-none lg:mx-0 w-full px-2 sm:px-4">
        <div className="max-w-md w-full mx-auto lg:mx-0">
          {/* Title */}
          <h1 className="text-4xl sm:text-5xl font-heading font-medium tracking-tight text-primary leading-none">
            Sign In.
          </h1>
          <p className="text-sm sm:text-base font-light text-secondary/80 mt-3 mb-8 leading-relaxed">
            Enter your credentials to access your personal atelier and member
            dashboard.
          </p>

          {/* Error Alert */}
          {errorMessage && (
            <div className="mb-6 flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 text-xs px-4 py-3 rounded-md">
              <svg
                className="w-4 h-4 shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                />
              </svg>
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-secondary/90 mb-2"
              >
                EMAIL ADDRESS
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hello@elegance.com"
                required
                autoComplete="email"
                disabled={loading}
                className="w-full bg-white border border-outline-variant/80 rounded-md px-4 py-3.5 text-sm text-primary placeholder:text-secondary/40 focus:outline-none focus:border-primary transition-colors shadow-sm disabled:opacity-50"
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="login-password"
                  className="text-[11px] uppercase tracking-[0.18em] font-semibold text-secondary/90"
                >
                  PASSWORD
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[11px] text-secondary/70 hover:text-primary underline transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                  disabled={loading}
                  className="w-full bg-white border border-outline-variant/80 rounded-md px-4 py-3.5 pr-12 text-sm text-primary placeholder:text-secondary/40 focus:outline-none focus:border-primary transition-colors shadow-sm disabled:opacity-50"
                />
                {/* Show/hide password toggle */}
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-secondary/50 hover:text-primary transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg
                      className="w-4.5 h-4.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-4.5 h-4.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white text-xs uppercase tracking-[0.2em] font-semibold py-4 rounded-md hover:bg-black/90 active:scale-[0.99] transition-all shadow-md mt-2 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>SIGNING IN...</span>
                </>
              ) : (
                "SIGN IN"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-7 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-outline-variant/60" />
            </div>
            <span className="relative bg-background px-4 text-[10px] uppercase tracking-[0.2em] font-medium text-secondary/60">
              OR SIGN IN WITH
            </span>
          </div>

          {/* Social Login Buttons */}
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
              <svg
                className="w-4 h-4 fill-current text-primary"
                viewBox="0 0 24 24"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.66-.8 1.11-1.92.99-3.04-.96.04-2.13.64-2.82 1.44-.61.71-1.15 1.86-1.01 2.96 1.08.08 2.18-.55 2.84-1.36z" />
              </svg>
              <span>APPLE</span>
            </button>
          </div>

          {/* Sign Up Link */}
          <div className="mt-8 text-center text-xs font-light text-secondary/80">
            New to ELÉGANCE?{" "}
            <Link
              to="/signup"
              className="font-semibold text-primary hover:underline ml-1"
            >
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
