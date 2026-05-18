import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const links = [
    { name: "Home", path: "/" },
    { name: "Produtos", path: "/produtos" },
    { name: "Sobre", path: "/sobre" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 font-sans">
      <nav
        className={`
          transition-all duration-300
          border-b border-white/10
          backdrop-blur-xl
          ${
            scrolled
              ? "bg-slate-950/90 shadow-[0_0_25px_rgba(124,58,237,0.15)]"
              : "bg-slate-950/60"
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 text-white"
          >
            <div
              className="
                w-10 h-10
                rounded-xl
                bg-linear-to-br
                from-cyan-400
                to-violet-600
                flex items-center justify-center
                shadow-lg shadow-cyan-500/20
              "
            >
              <img src="/icone_fox_guard.png" alt="FoxGuard Logo" className="w-8 h-8 object-contain" />
            </div>

            <h1 className="text-xl font-bold tracking-tight">
              <span className="font-extrabold">Fox</span>
              <span className="font-light text-white/80">Guard</span>
            </h1>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setActive(link.name)}
                className={`
                  relative
                  text-sm
                  transition-all duration-300
                  ${
                    active === link.name
                      ? "text-white"
                      : "text-white/60 hover:text-white"
                  }
                `}
              >
                {link.name}

                <span
                  className={`
                    absolute
                    left-0
                    -bottom-2
                    h-0.5
                    bg-cyan-400
                    transition-all duration-300
                    ${
                      active === link.name
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }
                  `}
                />
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <Link
              to="/produtos"
              onClick={() => setActive("Produtos")}
              className="
                hidden md:flex
                items-center gap-2
                px-5 py-3
                rounded-xl
                text-sm font-semibold
                text-white
                bg-linear-to-r
                from-violet-600
                to-cyan-500
                hover:scale-105
                transition-all duration-300
                shadow-lg shadow-violet-500/20
              "
            >
              Ver Produtos
              <ArrowRight size={18} />
            </Link>

            {/* Mobile Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="
                md:hidden
                text-white
                p-2
              "
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`
          md:hidden
          overflow-hidden
          transition-all duration-300
          backdrop-blur-xl
          bg-slate-950/95
          border-b border-white/10
          ${
            menuOpen
              ? "max-h-100 opacity-100"
              : "max-h-0 opacity-0"
          }
        `}
      >
        <div className="px-6 py-6 flex flex-col gap-6">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => {
                setActive(link.name);
                setMenuOpen(false);
              }}
              className={`
                text-sm font-medium transition-all
                ${
                  active === link.name
                    ? "text-white"
                    : "text-white/60"
                }
              `}
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/produtos"
            onClick={() => {
              setActive("Produtos");
              setMenuOpen(false);
            }}
            className="
              flex items-center justify-center gap-2
              px-5 py-3
              rounded-xl
              text-sm font-semibold
              text-white
              bg-linear-to-r
              from-violet-600
              to-cyan-500
            "
          >
            Ver Produtos
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;