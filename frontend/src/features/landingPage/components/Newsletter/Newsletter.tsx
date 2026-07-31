import { useState, type FormEvent } from "react";
import Container from "@/componets/ui/Container/Container";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-24 lg:py-36 bg-background border-t border-outline-variant/40">
      <Container className="max-w-[1750px]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-medium tracking-tight text-primary mb-5">
            Join the Journal
          </h2>

          <p className="text-base lg:text-lg font-light text-secondary/80 leading-relaxed mb-12 max-w-xl mx-auto">
            Subscribe to receive editorial content, exclusive previews, and invitations to upcoming collection launches.
          </p>

          {submitted ? (
            <div className="p-6 bg-surface-variant rounded-xl text-primary font-medium tracking-wide animate-fadeIn">
              Thank you for subscribing. Welcome to the ELÉGANCE journal.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-4 max-w-lg mx-auto">
              <div className="relative w-full">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER YOUR EMAIL"
                  required
                  className="w-full bg-transparent border-b border-primary/40 py-3.5 px-1 text-sm tracking-wider uppercase placeholder:text-secondary/50 focus:outline-none focus:border-primary transition-colors text-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 bg-primary text-background text-xs uppercase tracking-[0.2em] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                SUBSCRIBE
              </button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
