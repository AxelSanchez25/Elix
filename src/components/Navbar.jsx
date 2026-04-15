import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bloquear scroll en móvil cuando el menú está abierto
  useEffect(() => {
    if (window.innerWidth <= 1024) {
      document.body.style.overflow = isOpen ? 'hidden' : 'auto';
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      {/* --- BARRA DESKTOP (Tu estilo actual) --- */}
      <nav className={`barra-de-navegacion ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo">
            <a href="#inicio">SANCHEZDV</a>
          </div>

          <ul className="nav-glass">
            <li><a href="#work">INICIO</a></li>
            <li><a href="#about">SOBRE MI</a></li>
            <li><a href="#labs">PROYECTOS</a></li>
          </ul>

          <div className="nav-actions">
            <a href="#contact" className="cta-tech">CONTACTO</a>
          </div>
        </div>
      </nav>

      {/* --- BOTÓN MÓVIL (Trigger) --- */}
      <button 
        className={`menu-trigger ${isOpen ? 'is-active' : ''}`} 
        onClick={toggleMenu}
      >
        <span className="menu-text">{isOpen ? 'CLOSE' : 'MENU'}</span>
        <div className="burger">
          <div className="line"></div>
          <div className="line"></div>
        </div>
      </button>

      {/* --- OVERLAY MÓVIL (El que me pediste) --- */}
      <nav className={`nav-overlay ${isOpen ? 'is-active' : ''}`}>
        <div className="nav-content">
          <ul className="nav-links">
            <li className="nav-item"><a href="#inicio" onClick={toggleMenu}>INICIO</a></li>
            <li className="nav-item"><a href="#work" onClick={toggleMenu}>SOBRE MI</a></li>
            <li className="nav-item"><a href="#about" onClick={toggleMenu}>PROYECTOS</a></li>
            <li className="nav-item"><a href="#contact" onClick={toggleMenu}>CONTACTO</a></li>
          </ul>
        </div>
        <div className="nav-footer">
          <div>© 2026 SANCHEZDV</div>
          <div className="nav-socials">
            <a href="#">LN</a>
            <a href="#">GH</a>
          </div>
        </div>
      </nav>
    </>
  );
}