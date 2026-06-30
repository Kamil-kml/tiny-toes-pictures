import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import "./Header.css";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className={clsx("header", isScrolled && "header-scrolled")}>
      <h2>Tiny Toes Photography</h2>
      <p>Magdalena Olejarz</p>

      <button
        className={clsx(
          "menu-button",
          isScrolled && "menu-button-scrolled",
          isOpen && "open",
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "✕" : "☰"}
      </button>

      <nav className={clsx("nav-menu", isOpen && "open")}>
        <Link to="/" onClick={() => setIsOpen(false)}>
          Home
        </Link>

        <Link to="/gallery" onClick={() => setIsOpen(false)}>
          Gallery
        </Link>

        <Link to="/newborn" onClick={() => setIsOpen(false)}>
          Newborn
        </Link>

        <Link to="/maternity" onClick={() => setIsOpen(false)}>
          Maternity
        </Link>

        <Link to="/family" onClick={() => setIsOpen(false)}>
          Family
        </Link>

        <Link to="/cakesmash" onClick={() => setIsOpen(false)}>
          Cake Smash
        </Link>

        <Link to="/contact" onClick={() => setIsOpen(false)}>
          Contact
        </Link>
      </nav>
    </section>
  );
}
