// src/SobreMi.jsx
import React, { useEffect } from 'react';

function SobreMi() {
  useEffect(() => {
    const contenido = document.getElementById('contenido');
    if (contenido) contenido.classList.add('visible'); 
    return () => {
      if (contenido) contenido.classList.remove('visible');
    };
  }, []);
  
  return (
    <div className="sobre-fondo">
      <h2>Sobre mí</h2>

      <p>
        ¡Hola! Soy <b>Jeisson Johastin Chinga Molina</b>, un apasionado por la tecnología, el desarrollo web y la innovación digital.
        Me gusta aprender, experimentar y construir cosas que puedan tener un impacto positivo en la vida de las personas.
      </p>

      <p>
        Desde mis primeros pasos en la informática descubrí que este mundo no solo se trata de máquinas y código,
        sino también de creatividad, lógica y resolver problemas de formas inteligentes.
      </p>

      <p>
        En este espacio quiero compartir mi recorrido profesional, mis metas y los proyectos que más me inspiran.
      </p>
    </div>
  );
}

export default SobreMi;