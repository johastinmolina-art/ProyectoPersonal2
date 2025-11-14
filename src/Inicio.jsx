// src/Inicio.jsx
import React, { useEffect } from 'react';
import perfilImage from '/JeiSson.jpg'; 

function Inicio() {
  useEffect(() => {
    const contenido = document.getElementById('contenido');
    if (contenido) contenido.classList.add('visible'); 
    return () => {
      if (contenido) contenido.classList.remove('visible');
    };
  }, []);

  return (
    <>
        <h2>Bienvenido a mi espacio personal</h2>

        <div className="perfil">
          <img 
            src={perfilImage} 
            alt="Foto de perfil de Jeisson Johastin Chinga Molina" 
          />
          <div className="texto">
            <p>
              Soy <b>Jeisson Johastin Chinga Molina</b>, un apasionado por la tecnología y la innovación digital.
              En este sitio compartiré mi historia, mis proyectos y las ideas que me inspiran a seguir aprendiendo día a día.
            </p>
          </div>
        </div>
    </>
  );
}

export default Inicio;

