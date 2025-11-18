import React, { useRef, useEffect } from "react";
import './App.css';

// Componente para una habilidad o idioma con barra de progreso animada
function Barra({ nombre, nivel }) {
  const ref = useRef(null);

  useEffect(() => {
    const barra = ref.current;
    if (barra) {
      barra.style.width = nivel; // anima la barra al cargar
    }
  }, [nivel]);

  return (
    <div className="habilidad-container">
      <span>{nombre}</span>
      <div className="barra-fondo">
        <div ref={ref} className="barra-llena"></div>
      </div>
    </div>
  );
}

// Componente para experiencia, educación, proyectos o certificaciones en forma de card
function Card({ titulo, empresa, periodo, descripcion, enlace }) {
  return (
    <div className="card">
      <h3>{titulo}</h3>
      {empresa && <p className="empresa">{empresa}</p>}
      {periodo && <p className="periodo">{periodo}</p>}
      {descripcion && <p>{descripcion}</p>}
      {enlace && <a href={enlace} target="_blank" rel="noopener noreferrer">Ver proyecto</a>}
    </div>
  );
}

function App() {
  return (
    <div className="contenedor-principal">
      {/* Header */}
      <div className="header">
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="Foto de perfil"
          className="foto-perfil"
        />
        <h1>Zakaria Bourahla</h1>
        <h2>Estudiante de DAM</h2>
        <p>📧 zakariab@gmail.com | 📱 600-123-456 | 📍 Zaragoza, España</p>
      </div>

      {/* Sobre Mí */}
      <div className="seccion">
        <h2 className="titulo-seccion">Sobre Mí</h2>
        <p>
          Soy un estudiante de desarrollo de interfaces con interés en el
          diseño web y la creación de interfaces modernas. Me gusta trabajar
          en proyectos visuales y aprender nuevas tecnologías.
        </p>
      </div>

      {/* Habilidades */}
      <div className="seccion">
        <h2 className="titulo-seccion">Habilidades</h2>
        <Barra nombre="HTML" nivel="90%" />
        <Barra nombre="CSS" nivel="85%" />
        <Barra nombre="JavaScript" nivel="80%" />
        <Barra nombre="React" nivel="75%" />
      </div>

      {/* Idiomas */}
      <div className="seccion">
        <h2 className="titulo-seccion">Idiomas</h2>
        <Barra nombre="Español" nivel="100%" />
        <Barra nombre="Inglés" nivel="85%" />
        <Barra nombre="Árabe" nivel="100%" />
        <Barra nombre="Francés" nivel="40%" />
      </div>

      {/* Experiencia */}
      <div className="seccion">
        <h2 className="titulo-seccion">Experiencia</h2>
        <Card
          titulo="Frontend Junior"
          empresa="Startup GreenTech"
          periodo="2023 - 2024"
          descripcion="Colaboré en el diseño y desarrollo de interfaces minimalistas."
        />
        <Card
          titulo="Prácticas como desarrollador"
          empresa="EcoSoft Digital"
          periodo="2022 - 2023"
          descripcion="Trabajé en optimizar y desarrollar apps."
        />
      </div>

      {/* Educación */}
      <div className="seccion">
        <h2 className="titulo-seccion">Educación</h2>
        <Card
          titulo="Bachillerato"
          empresa="IES Pedro de Luna"
          periodo="2018 - 2020"
        />
      </div>

      {/* Proyectos Destacados */}
      <div className="seccion">
        <h2 className="titulo-seccion">Proyectos Destacados</h2>
        <Card
          titulo="Portfolio Personal"
          descripcion="Desarrollé mi portfolio en React con diseño minimalista y responsive."
          
        />
        <Card
          titulo="Web de Prácticas DAM"
          descripcion="Aplicación web para gestión de tareas usando React y Firebase."
        />
      </div>

      {/* Certificaciones */}
      <div className="seccion">
        <h2 className="titulo-seccion">Certificaciones</h2>
        <Card
          titulo="Curso de React"
          empresa="Udemy"
          periodo="2024"
        />
        <Card
          titulo="Certificación de Inglés B2"
          empresa="Cambridge"
          periodo="2023"
        />
      </div>
    </div>
  );
}

export default App;

