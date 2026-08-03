import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "../ui/Container/Container";
import { useAuth, getInitials } from "@/hooks/useAuth";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import {
  dashboardService,
  type DashboardProduct,
} from "@/features/dashboard/services/dashboardService";
const shopLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Women", href: "/shop?cat=women" },
  { label: "Men", href: "/shop?cat=men" },
  { label: "Kids", href: "/shop?cat=kids" },
];

export default function DashboardNavbar() {
  const { user } = useAuth();
  const [cartCount] = useState(0);
  const [wishlistCount] = useState(8);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<DashboardProduct[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Logout",
      text: "Are you sure you want to log out?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
    });
    if (result.isConfirmed) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      toast.success("logout successful");
      navigate("/login");
    }
  };
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const runSearch = async () => {
        if (!searchQuery.trim()) {
          setSearchResults([]);
          setIsSearching(false);
          return;
        }

        try {
          setIsSearching(true);
          const { data } = await dashboardService.search(searchQuery);
          setSearchResults(data.items ?? []);
        } catch (error) {
          console.error("Search failed", error);
          setSearchResults([]);
        } finally {
          setIsSearching(false);
        }
      };

      void runSearch();
    }, 250);

    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target;

      if (!(target instanceof Node)) return;

      if (containerRef.current && !containerRef.current.contains(target)) {
        if (searchQuery.trim() === "") {
          setIsOpen(false);
        }
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (searchQuery === "") {
          setIsOpen(false);
        }

        inputRef.current?.blur();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [searchQuery]);

  const handleClear = () => {
    setSearchQuery("");
    setSearchResults([]);
    if (inputRef.current) inputRef.current.focus();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant bg-background/95 backdrop-blur-sm">
      {/* Top announcement strip */}
      <div className="bg-black px-4 py-2 text-center text-[10px] font-mono uppercase tracking-[0.25em] text-white">
        Complimentary shipping on all orders above ₹500 · Private Circle members
        receive early access
      </div>

      <nav>
        <Container className="flex h-24 items-center justify-between max-w-[1750px]">
          {/* Left: Brand Logo */}
          <Link
            to="/dashboard"
            className="shrink-0 text-[2.2rem] font-heading font-medium tracking-[0.18em] text-primary transition-opacity hover:opacity-80"
          >
            ELÉGANCE
          </Link>

          {/* Centre: Shop Nav Links */}
          <ul className="hidden lg:flex items-center gap-8 xl:gap-12">
            {shopLinks.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.href}
                  className="relative text-base font-normal tracking-[0.08em] text-primary transition-colors duration-300 hover:text-black after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:bg-black after:transition-all after:duration-300 after:ease-in-out hover:after:w-full"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right: Actions */}
          <div className="flex items-center gap-5 shrink-0">
            {/* Search */}
            <div
              ref={containerRef}
              onClick={() => setIsOpen(true)}
              className={`relative flex h-11 items-center overflow-visible rounded-full border border-outline-variant/70 bg-surface-variant/50 px-3 transition-all duration-300 ease-in-out cursor-text ${
                isOpen
                  ? "w-72 border-primary bg-white shadow-sm"
                  : "w-11 justify-center border-transparent"
              }`}
            >
              {/* Search Icon */}
              <button
                type="button"
                className="shrink-0 text-secondary transition-colors hover:text-primary"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen(true);
                  inputRef.current?.focus();
                }}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607z"
                  />
                </svg>
              </button>

              {/* Input */}
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className={`ml-2 bg-transparent text-sm outline-none transition-all duration-300 placeholder:text-secondary/50 ${
                  isOpen
                    ? "w-full opacity-100"
                    : "w-0 opacity-0 pointer-events-none"
                }`}
              />

              {/* Clear Button */}
              {isOpen && searchQuery && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClear();
                  }}
                  className="ml-2 text-secondary hover:text-primary"
                >
                  ✕
                </button>
              )}

              {isOpen &&
                (searchQuery || isSearching || searchResults.length > 0) && (
                  <div className="absolute left-0 top-full z-[60] mt-2 w-full overflow-hidden rounded-xl border border-outline-variant/70 bg-white shadow-xl">
                    {isSearching ? (
                      <div className="px-4 py-3 text-sm text-secondary/70">
                        Searching...
                      </div>
                    ) : searchResults.length > 0 ? (
                      <ul>
                        {searchResults.map((item) => (
                          <li key={item.id}>
                            <Link
                              to={`/product/${item.id}`}
                              className="flex items-center justify-between px-4 py-3 text-sm hover:bg-surface-variant/50"
                              onClick={() => setIsOpen(false)}
                            >
                              <span className="text-primary">{item.name}</span>
                              <span className="text-[11px] uppercase tracking-[0.18em] text-secondary/70">
                                {item.category}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="px-4 py-3 text-sm text-secondary/70">
                        No matching pieces found.
                      </div>
                    )}
                  </div>
                )}
            </div>

            {/* Wishlist */}
            <button
              aria-label="Wishlist"
              className="relative rounded-full p-2.5 text-secondary transition-colors hover:bg-surface-variant hover:text-primary"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                />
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
              className="relative rounded-full p-2.5 text-secondary transition-colors hover:bg-surface-variant hover:text-primary"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"
                />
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
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-xs font-heading font-medium tracking-wide text-white transition-opacity group-hover:opacity-80">
                  {user ? getInitials(user.name) : "?"}
                </div>
                {/* Down chevron */}
                <svg
                  className={`w-3.5 h-3.5 text-secondary transition-transform duration-200 ${profileOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {profileOpen && (
                <div className="absolute right-0 z-50 mt-3 w-56 overflow-hidden rounded-xl border border-outline-variant/80 bg-white shadow-xl animate-in fade-in slide-in-from-top-2 duration-150">
                  {/* User info header */}
                  <div className="px-4 py-4 border-b border-outline-variant/60 bg-surface-variant/30">
                    <p className="text-xs font-semibold text-primary">
                      {user?.name ?? "Member"}
                    </p>
                    <p className="text-[11px] font-light text-secondary/80 mt-0.5">
                      {user?.email ?? ""}
                    </p>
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
