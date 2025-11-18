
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
        <p>📧 zakaria@example.com | 📱 600-123-456 | 📍 Zaragoza, España</p>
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
        <div className="lista-habilidades">
          <div className="habilidad">HTML</div>
          <div className="habilidad">CSS</div>
          <div className="habilidad">JavaScript</div>
          <div className="habilidad">React</div>
        </div>
      </div>

      {/* Experiencia */}
      <div className="seccion">
        <h2 className="titulo-seccion">Experiencia</h2>

        <div className="item-experiencia">
          <h3>Frontend Junior</h3>
          <p className="empresa">Startup GreenTech</p>
          <p className="periodo">2023 - 2024</p>
          <p>Colaboré en el diseño y desarrollo de interfaces minimalistas.</p>
        </div>

        <div className="item-experiencia">
          <h3>Prácticas en Desarrollo Web</h3>
          <p className="empresa">EcoSoft Digital</p>
          <p className="periodo">2022 - 2023</p>
          <p>Trabajé en maquetación, optimización y mejoras visuales.</p>
        </div>
      </div>

      {/* Educación */}
      <div className="seccion">
        <h2 className="titulo-seccion">Educación</h2>

        <div className="item-experiencia">
          <h3>Bachillerato Tecnológico</h3>
          <p className="empresa">IES Pedro de Luna</p>
          <p className="periodo">2018 - 2020</p>
        </div>
      </div>
    </div>
  );


  
}

export default App
