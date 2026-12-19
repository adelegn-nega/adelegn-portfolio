import { useState } from "react";
import { MoonIcon, SunIcon } from "./Icons.jsx";

const links = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

export default function Navigation({ theme, onThemeChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const nextTheme = theme === "dark" ? "light" : "dark";

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">AN</span>
          <span>Adelegn Nega</span>
        </a>

        <button
          aria-label={`Switch to ${nextTheme} theme`}
          className="theme-toggle"
          onClick={() => onThemeChange(nextTheme)}
          title={`Switch to ${nextTheme} theme`}
          type="button"
        >
          {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          <span className="theme-toggle-label">{nextTheme}</span>
        </button>

        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`menu-toggle ${menuOpen ? "menu-open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <span />
          <span />
        </button>

        <nav
          aria-label="Main navigation"
          className={`primary-nav ${menuOpen ? "nav-open" : ""}`}
          id="primary-navigation"
        >
          {links.map(([label, href]) => (
            <a href={href} key={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
