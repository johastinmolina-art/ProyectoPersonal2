// src/Contacto.jsx
import React, { useEffect } from 'react';

function Contacto() {
  useEffect(() => {
    const contenido = document.getElementById('contenido');
    if (contenido) contenido.classList.add('visible'); 
    return () => {
      if (contenido) contenido.classList.remove('visible');
    };
  }, []);

  return (
    <>
      <h2>Contacto</h2>
      <p>
        Si deseas ponerte en contacto conmigo, puedes hacerlo a través de las siguientes plataformas:
      </p>

      <ul>
        <li><b> Email:</b> jeissonchinga@ejemplo.com</li>
        <li><b> Facebook: </b><a href="https://Facebook.com/" target="_blank" rel="noopener noreferrer">jeissonjohastin</a></li>
        <li><b> GitHub:</b> <a href="https://github.com/" target="_blank" rel="noopener noreferrer">github.com/johastinmolina-art</a></li>
      </ul>

      <p>
        También puedes dejarme un mensaje o sugerencia.  
        ¡Siempre estoy abierto a nuevas ideas y colaboraciones!
      </p>
    </>
  );
}

export default Contacto;