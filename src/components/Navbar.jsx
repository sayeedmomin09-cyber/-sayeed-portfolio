
import { useState } from "react";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="#home" className="nav-logo">
        <span className="copyright">©</span>

        <div className="logo-text">
          <span className="logo-default">Code by Sayeed</span>
          <span className="logo-hover">Sayeed Momin</span>
        </div>
      </a>

      <div className={`nav-links ${open ? "active" : ""}`}>
        <a href="#work" onClick={() => setOpen(false)}>
          Work
        </a>

        <a href="#about" onClick={() => setOpen(false)}>
          About
        </a>

        <a href="#contact" onClick={() => setOpen(false)}>
          Contact
        </a>
      </div>

      <button
        className="mobile-menu"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        {open ? <X size={28} /> : <Menu size={28} />}
      </button>
    </nav>
  );
}
