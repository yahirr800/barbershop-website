import { Link } from "react-router-dom";
import logo from "../assets/logo(1).png";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4 h-[80px]">
        <Link to="/">
  <img
    src={logo}
    alt="Fresh Out Barbershop"
    className="h-full max-h-[80px] w-auto object-contain transition hover:opacity-80"
  />
</Link>

        <ul className="hidden items-center gap-8 text-sm font-medium uppercase tracking-[0.08em] md:flex">
          <li>
            <Link to="/" className="transition hover:text-amber-400">
              Home
            </Link>
          </li>
          <li>
            <Link to="/pricing" className="transition hover:text-amber-400">
              Pricing
            </Link>
          </li>
          <li>
            <Link to="/gallery" className="transition hover:text-amber-400">
              Gallery
            </Link>
          </li>
           <li>
            <Link to="/about" className="transition hover:text-amber-400">
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" className="transition hover:text-amber-400">
              Contact
            </Link>
          </li>
        </ul>

        <Link
          to="/contact"
          className="rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-amber-300"
        >
          Book Now
        </Link>
      </nav>
    </header>
  );
}