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
            <li><a href="#index">INICIO</a></li>
            <li><a href="#sobremi">SOBRE MI</a></li>
            <li><a href="#projects">PROYECTOS</a></li>
          </ul>

          <div className="nav-actions">
            <a href="mailto:sanchezaxel2020@gmail.com"  className="cta-tech">CONTACTO</a>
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
            <li className="nav-item"><a href="#index" onClick={toggleMenu}>INICIO</a></li>
            <li className="nav-item"><a href="#sobremi" onClick={toggleMenu}>SOBRE MI</a></li>
            <li className="nav-item"><a href="#projects" onClick={toggleMenu}>PROYECTOS</a></li>
            <li className="nav-item"><a href="mailto:sanchezaxel2020@gmail.com" onClick={toggleMenu}>CONTACTO</a></li>
          </ul>
        </div>
        <div className="nav-footer">
          <div>© 2026 SANCHEZDV</div>
          <div className="nav-socials">
            <a href="https://www.instagram.com/sanchez_axel7?igsh=MWtjbnV5dXR3YnpkZQ%3D%3D&amp;utm_source=qr">LN</a>
            <a href="https://github.com/AxelSanchez25">GH</a>
          </div>
        </div>
      </nav>
    </>
  );
}