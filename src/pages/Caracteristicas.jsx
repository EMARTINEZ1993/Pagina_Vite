const Caracteristicas = () => {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4 fw-bold">
        Características de Vite
      </h2>

      <p className="lead text-center mb-5">
        Vite es una herramienta moderna de desarrollo frontend que se destaca
        por su velocidad, simplicidad y excelente experiencia para el
        desarrollador.
      </p>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">⚡ Arranque ultrarrápido</h5>
              <p className="card-text">
                Vite utiliza módulos ES nativos del navegador, lo que permite
                iniciar el servidor de desarrollo casi de forma instantánea.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">🔄 Hot Module Replacement (HMR)</h5>
              <p className="card-text">
                Los cambios en el código se reflejan al instante sin recargar
                toda la página, mejorando la productividad.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">📦 Build optimizado</h5>
              <p className="card-text">
                Usa Rollup para generar archivos optimizados, ligeros y listos
                para producción.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">🧩 Soporte para frameworks</h5>
              <p className="card-text">
                Compatible con React, Vue, Svelte y otros frameworks modernos
                desde la configuración inicial.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">🛠️ Configuración sencilla</h5>
              <p className="card-text">
                Permite una configuración mínima y clara, ideal para proyectos
                pequeños, medianos y grandes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Caracteristicas;
