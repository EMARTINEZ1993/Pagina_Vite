const Inicio = () => {
  return (
    <div className="container my-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold text-primary">
          Bienvenido a Vite
        </h2>
        <p className="lead text-secondary">
          Una herramienta rápida y moderna para el desarrollo frontend
        </p>
      </div>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="p-4 bg-white shadow-sm rounded h-100">
            <h5 className="text-primary">¿Qué es Vite?</h5>
            <p>
              Vite es un entorno de desarrollo moderno que permite crear
              aplicaciones web con un arranque inmediato.
            </p>
          </div>
        </div>

        <div className="col-md-6">
          <div className="p-4 bg-white shadow-sm rounded h-100">
            <h5 className="text-primary">¿Por qué usarlo?</h5>
            <ul className="list-unstyled">
              <li>⚡ Arranque instantáneo</li>
              <li>🔄 Recarga en caliente</li>
              <li>📦 Build optimizado</li>
              <li>🧩 Compatible con React</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inicio;
