// src/Blog.jsx
import React, { useEffect } from 'react';

function Blog() {
  useEffect(() => {
    const contenido = document.getElementById('contenido');
    if (contenido) contenido.classList.add('visible'); 
    return () => {
      if (contenido) contenido.classList.remove('visible');
    };
  }, []);

  return (
    <div className="blog-fondo">
      <h2>Blog Personal</h2>
      <p>
        En esta sección comparto mis reflexiones, aprendizajes y experiencias dentro del mundo de la tecnología.  
        Cada artículo refleja parte de mi crecimiento profesional y personal.
      </p>

      <article>
        <h3> Mi historia en la tecnología</h3>
        <p>
          Desde que descubrí mi pasión por la informática, he buscado comprender cómo la tecnología puede mejorar la vida de las personas.
          Estudiar <b>Tecnología de la Información</b> me ha permitido explorar campos como la programación, redes y desarrollo web.
        </p>
      </article>

      <article>
        <h3> La importancia de la curiosidad</h3>
        <p>
          La tecnología cambia constantemente, y la mejor herramienta que tenemos es la curiosidad.
          Aprender, probar y equivocarse son los pasos naturales del crecimiento en este ámbito.
        </p>
      </article>
    </div>
  );
}

export default Blog;