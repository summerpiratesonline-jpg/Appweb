import Navbar from "../components/Navbar";

export default function Clientes() {
  return (
    <>
      <Navbar />

      <section className="page">
        <h1>Clientes</h1>

        <p>
          Ordena comida, supermercados y más desde
          tu celular con tracking en tiempo real.
        </p>

        <div className="cards">
          <div className="card">
            <h3>Pedidos rápidos</h3>
            <p>Entrega en minutos.</p>
          </div>

          <div className="card">
            <h3>Tracking en vivo</h3>
            <p>Mira tu pedido en tiempo real.</p>
          </div>

          <div className="card">
            <h3>Pagos seguros</h3>
            <p>Tarjeta, efectivo y más.</p>
          </div>
        </div>
      </section>
    </>
  );
}