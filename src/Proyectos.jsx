// src/Proyectos.jsx
import React, { useEffect } from 'react';

function Proyectos() {
  useEffect(() => {
    const contenido = document.getElementById('contenido');
    if (contenido) contenido.classList.add('visible'); 
    return () => {
      if (contenido) contenido.classList.remove('visible');
    };
  }, []);

  return (
    <>
      <h2>Mis Proyectos</h2>
      <p>
        Este es el primer proyecto que he desarrollo en este periodo y en los que he participado.  
        Representa un paso más en mi aprendizaje dentro del mundo tecnológico.
      </p>

      <ul>
        <li><b> Portafolio Web:</b> Diseño y desarrollo de mi sitio personal con HTML, CSS y JavaScript.</li>
      </ul>
    </>
  );
}

export default Proyectos;