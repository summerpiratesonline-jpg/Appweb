import Navbar from "../components/Navbar";

const services = [
  {
    title: "Comida",
    icon: "🍔",
    description: "Ordena comida de tus restaurantes favoritos.",
  },

  {
    title: "Supermercado",
    icon: "🛒",
    description: "Compra productos y recíbelos rápido.",
  },

  {
    title: "Farmacia",
    icon: "💊",
    description: "Medicamentos y productos esenciales.",
  },

  {
    title: "Taxi",
    icon: "🚕",
    description: "Solicita viajes en minutos.",
  },

  {
    title: "Envíos",
    icon: "📦",
    description: "Envía paquetes de forma segura.",
  },

  {
    title: "Mascotas",
    icon: "🐶",
    description: "Productos y servicios para mascotas.",
  },

  {
    title: "Tiendas",
    icon: "🛍️",
    description: "Compra en tiendas locales fácilmente.",
  },

  {
    title: "Licorería",
    icon: "🍾",
    description: "Bebidas y más directo a tu puerta.",
  },
];

export default function PedirAhoraPage() {
  return (
    <div className="bg-background min-h-screen">

      <Navbar />

      {/* HERO */}
      <section className="pt-40 pb-16 px-6">

        <div className="max-w-7xl mx-auto text-center">

          <h1 className="text-6xl font-black text-dark mb-6">
            ¿Qué deseas pedir hoy?
          </h1>

          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Explora todos los servicios disponibles
            dentro de Hudson.
          </p>

        </div>

      </section>

      {/* SERVICES */}
      <section className="pb-24 px-6">

        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300 cursor-pointer"
            >

              <div className="text-6xl mb-6">
                {service.icon}
              </div>

              <h3 className="text-2xl font-black text-dark mb-3">
                {service.title}
              </h3>

              <p className="text-gray-500 leading-relaxed">
                {service.description}
              </p>

              <button className="mt-6 bg-primary text-white px-5 py-3 rounded-full font-semibold hover:scale-105 transition">
                Explorar
              </button>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}