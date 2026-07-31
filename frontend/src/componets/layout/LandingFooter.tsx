import Container from "../ui/Container/Container";
import { Link } from "react-router-dom";

export default function LandingFooter() {
  return (
    <footer className="bg-background border-t border-outline-variant pt-16 pb-12">
      <Container className="max-w-[1750px]">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-16 pb-16 border-b border-outline-variant/50">
          {/* Brand Info Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Link
                to="/"
                className="text-2xl font-heading font-medium tracking-[0.18em] text-primary hover:opacity-80 transition-opacity"
              >
                ELÉGANCE
              </Link>
              <p className="mt-4 text-sm font-light text-secondary/80 max-w-sm leading-relaxed">
                Crafting a more thoughtful heritage. Timeless design for refined modern living.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-5 mt-8">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-outline-variant flex items-center justify-center text-primary hover:bg-primary hover:text-background transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Pinterest"
                className="w-9 h-9 rounded-full border border-outline-variant flex items-center justify-center text-primary hover:bg-primary hover:text-background transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.627 0-12 5.372-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Links Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* About Column */}
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-primary mb-5">
                ABOUT
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/about" className="text-sm font-light text-secondary hover:text-primary transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/collections" className="text-sm font-light text-secondary hover:text-primary transition-colors">
                    Collections
                  </Link>
                </li>
                <li>
                  <Link to="/journey" className="text-sm font-light text-secondary hover:text-primary transition-colors">
                    Our Story
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support Column */}
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-primary mb-5">
                SUPPORT
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/shipping" className="text-sm font-light text-secondary hover:text-primary transition-colors">
                    Shipping
                  </Link>
                </li>
                <li>
                  <Link to="/returns" className="text-sm font-light text-secondary hover:text-primary transition-colors">
                    Returns
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-sm font-light text-secondary hover:text-primary transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal Column */}
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-primary mb-5">
                LEGAL
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/sustainability" className="text-sm font-light text-secondary hover:text-primary transition-colors">
                    Sustainability
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="text-sm font-light text-secondary hover:text-primary transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-light text-secondary/70 gap-4">
          <p>© {new Date().getFullYear()} ELÉGANCE. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>AUSTRALIA / AUD ($)</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
