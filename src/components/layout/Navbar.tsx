import { useState, useEffect } from "react";
import { companyInfo } from "../data/Company";

const sections = ["home", "about", "services", "contact"];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  // Detect active section while scrolling
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;

      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActive(id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = (id: string) =>
    `relative cursor-pointer transition text-slate-700 hover:text-cyan-600
     after:absolute after:left-0 after:-bottom-1 after:h-[2px]
     after:w-full after:origin-left after:scale-x-0
     after:bg-cyan-500 after:transition-transform
     hover:after:scale-x-100
     ${active === id ? "text-cyan-600 after:scale-x-100" : ""}`;

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/90 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <a href="#home" className="text-2xl font-extrabold tracking-tight text-blue-900">
          {companyInfo.name}
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8 font-medium">
          <a href="#home" className={linkClass("home")}>Home</a>
          <a href="#about" className={linkClass("about")}>About</a>
          <a href="#services" className={linkClass("services")}>Services</a>
          <a href="#contact" className={linkClass("contact")}>Contact</a>
        </nav>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center justify-center
                     bg-gradient-to-r from-cyan-500 to-blue-600
                     text-white px-6 py-2.5 rounded-lg font-semibold
                     shadow-md hover:shadow-lg hover:opacity-95 transition"
        >
          Get in Touch
        </a>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col justify-center gap-1.5"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          <span className={`h-0.5 w-6 bg-slate-800 transition ${open && "rotate-45 translate-y-2"}`} />
          <span className={`h-0.5 w-6 bg-slate-800 transition ${open && "opacity-0"}`} />
          <span className={`h-0.5 w-6 bg-slate-800 transition ${open && "-rotate-45 -translate-y-2"}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300
        ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <nav className="bg-white px-6 py-6 space-y-4 font-medium border-t">
          {sections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="block hover:text-cyan-600 capitalize"
            >
              {id}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="block mt-4 text-center
                       bg-gradient-to-r from-cyan-500 to-blue-600
                       text-white px-5 py-2.5 rounded-lg font-semibold"
          >
            Get in Touch
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
