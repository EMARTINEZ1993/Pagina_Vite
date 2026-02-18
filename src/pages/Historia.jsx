const Historia = () => {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4 fw-bold">
        Historia de Vite
      </h2>

      <p className="lead text-center mb-5">
        Vite surge como una alternativa moderna a las herramientas tradicionales
        de construcción frontend, enfocándose en mejorar el rendimiento y la
        experiencia del desarrollador.
      </p>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">📅 Origen</h5>
              <p className="card-text">
                Vite fue creado en 2020 por Evan You, el creador de Vue.js, con el
                objetivo de solucionar los tiempos de arranque lentos en
                proyectos frontend grandes.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">🚀 Evolución</h5>
              <p className="card-text">
                Gracias a su arquitectura basada en módulos ES, Vite logró un
                enfoque innovador que marcó una nueva generación de herramientas
                de desarrollo.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">🌍 Expansión</h5>
              <p className="card-text">
                Inicialmente enfocado en Vue, Vite se expandió rápidamente para
                soportar React, Svelte y otros frameworks modernos.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">🔮 Presente y futuro</h5>
              <p className="card-text">
                Hoy en día, Vite es una de las herramientas más populares para
                crear aplicaciones web modernas, rápidas y escalables.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Historia;
