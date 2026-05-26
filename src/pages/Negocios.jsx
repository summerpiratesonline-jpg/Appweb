import Navbar from "../components/Navbar";

export default function Negocios() {
  return (
    <>
      <Navbar />

      <section className="page">
        <h1>Negocios</h1>

        <p>
          Conecta tu restaurante o tienda y recibe
          pedidos automáticamente.
        </p>

        <div className="cards">
          <div className="card">
            <h3>Más ventas</h3>
            <p>Llega a más clientes.</p>
          </div>

          <div className="card">
            <h3>Panel administrativo</h3>
            <p>Gestiona pedidos fácilmente.</p>
          </div>

          <div className="card">
            <h3>Estadísticas</h3>
            <p>Control total de ingresos.</p>
          </div>
        </div>
      </section>
    </>
  );
}