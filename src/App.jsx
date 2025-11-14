// src/App.jsx
import React, { useState, useEffect } from 'react';

// IMPORTACIONES CRÍTICAS: NO DEBEN LLEVAR LLAVES {}
import Inicio from './Inicio.jsx';
import SobreMi from './SobreMi.jsx';
import Proyectos from './Proyectos.jsx';
import Blog from './Blog.jsx';
import Contacto from './Contacto.jsx';

function App() {
  const [seccionActual, setSeccionActual] = useState('Inicio'); 

  const cambiarSeccion = (seccion) => {
    setSeccionActual(seccion);
  };
  
  const renderSeccion = () => {
    switch (seccionActual) {
      case 'Inicio':
        return <Inicio />;
      case 'SobreMi':
        return <SobreMi />;
      case 'Proyectos':
        return <Proyectos />;
      case 'Blog':
        return <Blog />;
      case 'Contacto':
        return <Contacto />;
      default:
        return <Inicio />;
    }
  };

  // Efecto de scroll para el Header
  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector('header');
      if (header) {
        if (window.scrollY > 10) {
          header.style.background = 'rgba(0, 0, 0, 0.9)';
          header.style.backdropFilter = 'blur(15px)';
        } else {
          header.style.background = 'rgba(0, 0, 0, 0.7)';
          header.style.backdropFilter = 'blur(10px)';
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* 1. HEADER */}
      <header>
        <div className="top-bar">
          <h1>Jeisson Johastin Chinga Molina</h1>
        </div>
        <nav>
          <a href="#" onClick={() => cambiarSeccion('Inicio')}>Inicio</a>
          <a href="#" onClick={() => cambiarSeccion('SobreMi')}>Sobre mí</a>
          <a href="#" onClick={() => cambiarSeccion('Proyectos')}>Proyectos</a>
          <a href="#" onClick={() => cambiarSeccion('Blog')}>Blog</a>
          <a href="#" onClick={() => cambiarSeccion('Contacto')}>Contacto</a>
        </nav>
      </header>

      {/* 2. MAIN (Contenido Centrado) */}
      <main>
        {/* Envoltura para el estilo de caja (.contenido) */}
        <div className="contenido" id="contenido">
            {renderSeccion()}
        </div>
      </main>

      {/* 3. FOOTER */}
      <footer>
        <p>&copy; 2023 Jeisson Johastin Chinga Molina. Todos los derechos reservados.</p>
      </footer>
    </>
  );
}

export default App;