import Navbar from "../components/Navbar";

export default function Contacto() {
  return (
    <>
      <Navbar />

      <section className="pt-40 px-6 max-w-5xl mx-auto">

        <h1 className="text-5xl font-black mb-6">
          Contacto
        </h1>

        <p className="text-gray-500 text-xl mb-10">
          Ponte en contacto con nuestro equipo.
        </p>

        <div className="bg-white shadow-xl rounded-3xl p-10">

          <div className="mb-6">
            <label className="block mb-2 font-semibold">
              Nombre
            </label>

            <input
              type="text"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
              placeholder="Tu nombre"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 font-semibold">
              Correo
            </label>

            <input
              type="email"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
              placeholder="correo@email.com"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 font-semibold">
              Mensaje
            </label>

            <textarea
              rows="5"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
              placeholder="Escribe tu mensaje..."
            />
          </div>

          <button className="bg-primary text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition">
            Enviar Mensaje
          </button>

        </div>

      </section>
    </>
  );
}