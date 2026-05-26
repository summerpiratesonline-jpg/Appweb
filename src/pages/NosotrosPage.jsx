import Navbar from "../components/Navbar";

export default function NosotrosPage() {
  return (
    <div className="bg-background min-h-screen">

      <Navbar />

      {/* HERO */}
      <section className="pt-40 pb-20 px-6">

        <div className="max-w-7xl mx-auto">

          <h1 className="text-6xl font-black text-dark mb-6">
            Sobre Hudson
          </h1>

          <p className="text-xl text-gray-500 max-w-3xl leading-relaxed">
            Hudson es una plataforma moderna de delivery
            enfocada en conectar clientes, negocios y
            repartidores mediante tecnología rápida,
            segura y eficiente.
          </p>

        </div>

      </section>

      {/* MISION - VISION */}
      <section className="pb-20 px-6">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">

          {/* MISION */}
          <div className="bg-white rounded-3xl p-10 shadow-xl">

            <h2 className="text-4xl font-black text-primary mb-6">
              Misión
            </h2>

            <p className="text-gray-500 text-lg leading-relaxed">
              Facilitar la conexión entre usuarios,
              comercios y repartidores ofreciendo una
              experiencia de delivery moderna, rápida
              y confiable para toda la comunidad.
            </p>

          </div>

          {/* VISION */}
          <div className="bg-white rounded-3xl p-10 shadow-xl">

            <h2 className="text-4xl font-black text-primary mb-6">
              Visión
            </h2>

            <p className="text-gray-500 text-lg leading-relaxed">
              Convertirnos en la plataforma de delivery
              líder de Latinoamérica mediante innovación,
              tecnología y excelencia en el servicio.
            </p>

          </div>

        </div>

      </section>

      {/* VALORES */}
      <section className="pb-24 px-6">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-5xl font-black text-dark mb-14 text-center">
            Nuestros Valores
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {/* CARD */}
            <div className="bg-white rounded-3xl p-8 shadow-lg">

              <div className="text-5xl mb-5">
                🚀
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Innovación
              </h3>

              <p className="text-gray-500 leading-relaxed">
                Buscamos constantemente nuevas formas
                de mejorar la experiencia del usuario.
              </p>

            </div>

            {/* CARD */}
            <div className="bg-white rounded-3xl p-8 shadow-lg">

              <div className="text-5xl mb-5">
                🤝
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Compromiso
              </h3>

              <p className="text-gray-500 leading-relaxed">
                Trabajamos con responsabilidad y pasión
                para ofrecer el mejor servicio posible.
              </p>

            </div>

            {/* CARD */}
            <div className="bg-white rounded-3xl p-8 shadow-lg">

              <div className="text-5xl mb-5">
                🔒
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Seguridad
              </h3>

              <p className="text-gray-500 leading-relaxed">
                Protegemos cada pedido, pago y usuario
                dentro de nuestra plataforma.
              </p>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}