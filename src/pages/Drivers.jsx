import Navbar from "../components/Navbar";

export default function Drivers() {
  return (
    <>
      <Navbar />

      <section className="page">
        <h1>Drivers</h1>

        <p>
          Genera ingresos entregando pedidos
          cuando quieras.
        </p>

        <div className="cards">
          <div className="card">
            <h3>Horarios flexibles</h3>
            <p>Trabaja cuando quieras.</p>
          </div>

          <div className="card">
            <h3>Ganancias rápidas</h3>
            <p>Cobra semanalmente.</p>
          </div>

          <div className="card">
            <h3>Mapa en tiempo real</h3>
            <p>Optimiza tus entregas.</p>
          </div>
        </div>
      </section>
    </>
  );
}