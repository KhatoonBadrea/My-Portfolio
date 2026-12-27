import { useEffect, useState } from "react";
import logo from "../../../assets/images/logo.svg";
import { whatsappHref } from "../../sections/Contact/contact.data";

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || menuOpen
          ? "border-[#E2EAEC] bg-white/90 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav
        data-no-trail
        className="container relative flex h-[76px] items-center justify-between"
      >
        <a href="#" className="flex h-14 shrink-0 items-center">
          <img
            src={logo}
            alt="Logo"
            className="block h-12 w-auto object-contain"
          />
        </a>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#172B3A] transition-colors duration-200 hover:text-[#1F747A]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden h-12 items-center justify-center rounded-full bg-[#172B3A] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#24465d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172B3A] md:inline-flex"
        >
          Get in touch ↗
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-[#7C8F9A] bg-white md:hidden"
        >
          <span
            className={`h-[2px] w-5 bg-[#172B3A] transition-transform ${
              menuOpen ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-[2px] w-5 bg-[#172B3A] transition-opacity ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-[2px] w-5 bg-[#172B3A] transition-transform ${
              menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-[#E2EAEC] bg-white pb-5 pt-2 md:hidden">
          <div className="container flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm font-semibold text-[#172B3A] transition-colors hover:text-[#1F747A]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-[#172B3A] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#24465d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172B3A]"
            >
              Get in touch ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
