
import "./Header.css";
import { useState } from "react";

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="header">
      <a href="#inicio" className="brand" onClick={() => setMenuAberto(false)}>
        <span className="brand-logo">
          <span className="logo-d">D</span>
          <span className="logo-c">C</span>
        </span>

        <span className="brand-info">
          <strong>Diogo de Oliveira Camargo</strong>
          <small>PORTFÓLIO</small>
        </span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuAberto(!menuAberto)}
        aria-label="Abrir ou fechar menu"
      >
        {menuAberto ? "✕" : "☰"}
      </button>

      <nav className={`nav-menu ${menuAberto ? "menu-aberto" : ""}`}>
        <a href="#inicio" onClick={() => setMenuAberto(false)}>Início</a>
        <a href="#projetos" onClick={() => setMenuAberto(false)}>Projetos</a>
        <a href="#sobre" onClick={() => setMenuAberto(false)}>Sobre</a>
        <a href="#contato" onClick={() => setMenuAberto(false)}>Contato</a>
      </nav>

      <a href="#contato" className="contact-button">
        Fale comigo <span>↗</span>
      </a>
    </header>
  );
}

export default Header;
