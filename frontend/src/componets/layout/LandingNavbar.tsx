import Container from "../ui/Container/Container";
import Button from "../ui/Button/Button";
import { Link } from "react-router-dom";
const navLinks = [
  {
    label: "Shop",

    href: "/login",
  },

  {
    label: "Collections",

    href: "/login",
  },

  {
    label: "About",

    href: "/about",
  },

  {
    label: "Journey",

    href: "/journey",
  },
];
export default function LandingNavbar() {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-outline-variant">
      <nav>
        <Container className="flex h-24 items-center justify-between max-w-[1750px]">
          <Link
            to="/"
            className="

              text-[2.2rem]

              font-heading

              font-medium

              tracking-[0.18em]

              text-primary

              transition-opacity

              hover:opacity-80

            "
          >
            ELÉGANCE
          </Link>
          <ul className="flex items-center gap-16">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="
relative
text-base
font-normal
tracking-wide
text-primary
transition-colors
duration-300
hover:text-black
after:absolute
after:left-0
after:-bottom-1
after:h-[1px]
after:w-0
after:bg-black
after:transition-all
after:duration-300
after:ease-in-out
hover:after:w-full

"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="outline" className="px-7 py-3">
                Login
              </Button>
            </Link>

            <Link to="/signup">
              <Button className="px-7 py-3">Sign Up</Button>
            </Link>
          </div>
        </Container>
      </nav>
    </header>
  );
}
