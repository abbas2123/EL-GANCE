import LandingNavbar from "@/componets/layout/LandingNavbar";
import Container from "@/componets/ui/Container/Container";
import SignUpForm from "../components/SignUpForm";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-background text-primary selection:bg-primary selection:text-background">
      <LandingNavbar />
      <main>
        <Container className="max-w-[1750px]">
          <SignUpForm />
        </Container>
      </main>
    </div>
  );
}
