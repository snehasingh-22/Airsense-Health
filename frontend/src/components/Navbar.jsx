
import { useState } from "react";
import { Link } from "react-router-dom";
import { HeartPulse, Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { currentUser, loading } = useAuth();

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "About", href: "#about" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2"
        >
          <div className="bg-emerald-600 text-white p-2 rounded-xl">
            <HeartPulse size={25} />
          </div>

          <span className="text-xl font-bold text-slate-900">
            Airsense
            <span className="text-emerald-600">
              {" "}Health
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-600 font-medium hover:text-emerald-600 transition"
            >
              {link.name}
            </a>
          ))}

        </div>

        {/* Desktop Authentication Buttons */}
        <div className="hidden lg:flex items-center gap-4">

          {!loading && (
            currentUser ? (

              <Link
                to="/dashboard"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-semibold transition"
              >
                Dashboard
              </Link>

            ) : (

              <>
                <Link
                  to="/login"
                  className="text-emerald-600 font-semibold hover:text-emerald-800 transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-semibold transition"
                >
                  Get Started
                </Link>
              </>

            )
          )}

        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-slate-700"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {menuOpen && (

        <div className="lg:hidden bg-white border-t border-slate-100 px-6 py-5 space-y-4">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-slate-600 font-medium hover:text-emerald-600"
            >
              {link.name}
            </a>
          ))}

          {!loading && (

            currentUser ? (

              <Link
                to="/dashboard"
                onClick={() => setMenuOpen(false)}
                className="block text-center bg-emerald-600 text-white py-3 rounded-xl font-semibold"
              >
                Dashboard
              </Link>

            ) : (

              <>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="block text-center border border-emerald-600 text-emerald-600 py-3 rounded-xl font-semibold"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="block text-center bg-emerald-600 text-white py-3 rounded-xl font-semibold"
                >
                  Get Started
                </Link>
              </>

            )

          )}

        </div>

      )}

    </nav>
  );
}

export default Navbar;
