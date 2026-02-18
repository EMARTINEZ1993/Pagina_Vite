const Pie = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container text-center">
        <p className="mb-1 fw-semibold">
          © 2026 – Proyecto React
        </p>

        <p className="mb-2 text-secondary">
          Desarrollado con React, Vite y Bootstrap
        </p>

        <div>
          <a href="#" className="text-white text-decoration-none mx-2">
            Inicio
          </a>
          |
          <a href="#" className="text-white text-decoration-none mx-2">
            Características
          </a>
          |
          <a href="#" className="text-white text-decoration-none mx-2">
            Historia
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Pie;
