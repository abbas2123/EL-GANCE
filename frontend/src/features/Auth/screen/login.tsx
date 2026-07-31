import Container from "@/componets/ui/Container/Container";
import Card from "@/componets/ui/Card/Card";
import Input from "@/componets/ui/Input/Input";
import Button from "@/componets/ui/Button/Button";
import { Link } from "react-router-dom";
export default function Login() {
  return (
    <Container>
      <div className="flex min-h-[80vh] flex-col items-center justify-center py-20">
        {/* Header */}

        <div className="text-center">
          <h1 className="font-heading text-5xl text-primary">Welcome Back</h1>

          <p className="mt-4 text-lg text-on-surface-variant">
            Please enter your credentials to access your account.
          </p>
        </div>

        {/* Login Card */}

        <Card className="mt-10 w-full max-w-xl rounded-2xl border-0 bg-white p-10 shadow-lg">
          <form className="space-y-8">
            {/* Email */}

            <div>
              <label className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-on-surface">
                Email Address
              </label>

              <Input
                type="email"
                placeholder="name@example.com"
                className="h-14"
              />
            </div>

            {/* Password */}

            <div>
              <div className="mb-3 flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-on-surface">
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm text-primary hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <Input type="password" placeholder="••••••••" className="h-14" />
            </div>

            {/* Button */}

            <Button className="w-full py-4">Sign In</Button>

            {/* Divider */}

            <hr className="border-outline-variant" />

            {/* Signup */}

            <p className="text-center text-on-surface-variant">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-semibold text-primary hover:underline"
              >
                Create Account
              </Link>
            </p>
          </form>
        </Card>

        {/* Bottom Links */}

        <div className="mt-10 flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-on-surface-variant">
          <Link to="#support" className="hover:text-primary">
            Support
          </Link>

          <span>•</span>

          <Link to="#terms" className="hover:text-primary">
            Terms of Service
          </Link>

          <span>•</span>

          <Link to="#privacy" className="hover:text-primary">
            Privacy
          </Link>
        </div>
      </div>
    </Container>
  );
}
