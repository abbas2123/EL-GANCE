import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "../ui/Container/Container";
import { useAuth, getInitials } from "@/hooks/useAuth";

const shopLinks = [
  { label: "WOMEN", href: "/dashboard?cat=women" },
  { label: "MEN", href: "/dashboard?cat=men" },
  { label: "KIDS", href: "/dashboard?cat=kids" },
  { label: "NEW ARRIVALS", href: "/dashboard?cat=new" },
  { label: "SALE", href: "/dashboard?cat=sale" },
];

export default function DashboardNavbar() {
  const { user } = useAuth();
  const [cartCount] = useState(0);
  const [wishlistCount] = useState(8);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-outline-variant shadow-sm">
      {/* Top announcement strip */}
      <div className="bg-black text-white text-center text-[10px] uppercase tracking-[0.25em] font-mono py-2 px-4">
        Complimentary shipping on all orders above $500 · Private Circle members receive early access
      </div>

      <nav>
        <Container className="flex h-20 items-center justify-between max-w-[1750px]">

          {/* Left: Brand Logo */}
          <Link
            to="/dashboard"
            className="text-[1.9rem] font-heading font-medium tracking-[0.18em] text-primary hover:opacity-80 transition-opacity shrink-0"
          >
            ELÉGANCE
          </Link>

          {/* Centre: Shop Nav Links */}
          <ul className="hidden lg:flex items-center gap-10 xl:gap-14">
            {shopLinks.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.href}
                  className="relative text-sm font-normal tracking-[0.08em] text-secondary hover:text-primary transition-colors duration-200 after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right: Actions */}
          <div className="flex items-center gap-5 shrink-0">

            {/* Search */}
            <button
              aria-label="Search"
              className="text-secondary hover:text-primary transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607z" />
              </svg>
            </button>

            {/* Wishlist */}
            <button
              aria-label="Wishlist"
              className="relative text-secondary hover:text-primary transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-black text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Bag */}
            <button
              aria-label="Shopping Bag"
              className="relative text-secondary hover:text-primary transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-black text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Vertical Divider */}
            <div className="w-px h-5 bg-outline-variant hidden sm:block" />

            {/* User Profile Dropdown */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setProfileOpen((p) => !p)}
                className="flex items-center gap-2 group"
                aria-label="User menu"
                aria-expanded={profileOpen}
              >
                {/* Avatar Circle */}
                <div className="w-8 h-8 rounded-full bg-black text-white text-xs font-heading font-medium flex items-center justify-center tracking-wide group-hover:opacity-80 transition-opacity">
                  {user ? getInitials(user.name) : "?"}
                </div>
                {/* Down chevron */}
                <svg
                  className={`w-3.5 h-3.5 text-secondary transition-transform duration-200 ${profileOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {profileOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-white border border-outline-variant/80 rounded-xl shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  {/* User info header */}
                  <div className="px-4 py-4 border-b border-outline-variant/60 bg-surface-variant/30">
                    <p className="text-xs font-semibold text-primary">{user?.name ?? "Member"}</p>
                    <p className="text-[11px] font-light text-secondary/80 mt-0.5">{user?.email ?? ""}</p>
                  </div>
                  {/* Menu Items */}
                  <div className="py-2">
                    {[
                      { label: "My Account", href: "/account" },
                      { label: "Orders & Deliveries", href: "/orders" },
                      { label: "Saved Items", href: "/wishlist" },
                      { label: "Atelier Credits", href: "/credits" },
                    ].map((item) => (
                      <Link
                        key={item.label}
                        to={item.href}
                        onClick={() => setProfileOpen(false)}
                        className="block px-4 py-2.5 text-xs font-light text-secondary hover:text-primary hover:bg-surface-variant/40 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                  {/* Logout */}
                  <div className="border-t border-outline-variant/60 py-2">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </nav>
    </header>
  );
}
