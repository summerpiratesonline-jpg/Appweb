import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (

    <section className="relative overflow-hidden min-h-screen bg-background pt-32">

      {/* BACKGROUND GLOW */}

      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-200 rounded-full blur-3xl opacity-30" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-300 rounded-full blur-3xl opacity-20" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center min-h-screen">

        {/* LEFT */}

        <motion.div

          initial={{
            opacity: 0,
            y: 40,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: 0.8,
          }}
        >

          <p className="text-primary font-bold uppercase tracking-widest mb-5">
            Delivery Moderno
          </p>

          <h1 className="text-6xl lg:text-7xl font-black leading-tight text-dark">

            Tu comida favorita,

            <span className="text-primary">
              {" "}entregada rápido
            </span>

          </h1>

          <p className="text-text text-xl leading-relaxed mt-8 max-w-xl">

            Ordena comida, supermercados y más
            desde tus negocios favoritos con tracking
            en tiempo real y delivery seguro.

          </p>

          {/* BUTTONS */}

          <div className="flex flex-wrap gap-5 mt-10">

        <Link
  to="/pedir-ahora"
  className="bg-primary hover:scale-105 transition text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg shadow-blue-200"
>

  Pedir Ahora

</Link>
            <Link
  to="/drivers"
  className="bg-white hover:bg-gray-50 transition border border-gray-200 px-8 py-4 rounded-full font-semibold text-lg"
>

  Ser Repartidor

</Link>

          </div>

          {/* STATS */}

          <div className="flex gap-10 mt-16 flex-wrap">

            <div>
              <h2 className="text-4xl font-black text-dark">
                +500
              </h2>

              <p className="text-text mt-2">
                Restaurantes
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-black text-dark">
                +10K
              </h2>

              <p className="text-text mt-2">
                Clientes felices
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-black text-dark">
                24/7
              </h2>

              <p className="text-text mt-2">
                Delivery activo
              </p>
            </div>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div

          initial={{
            opacity: 0,
            scale: 0.9,
          }}

          animate={{
            opacity: 1,
            scale: 1,
          }}

          transition={{
            duration: 0.8,
          }}

          className="relative flex justify-center"
        >

          {/* PHONE */}

          <div className="relative z-10 bg-white w-[340px] h-[700px] rounded-[45px] shadow-2xl border border-gray-100 p-4">

            {/* NOTCH */}

            <div className="w-32 h-6 bg-black rounded-full mx-auto mb-5" />

            {/* SCREEN */}

            <div className="bg-secondary rounded-[35px] w-full h-full overflow-hidden p-5 flex flex-col">

              {/* HEADER */}

              <div className="flex justify-between items-center">

                <div>

                  <h2 className="font-black text-2xl text-dark">
                    Hudson
                  </h2>

                  <p className="text-text text-sm">
                    Fast Delivery
                  </p>

                </div>

                <div className="bg-primary text-white w-12 h-12 rounded-2xl flex items-center justify-center text-xl">

                  🛵

                </div>

              </div>

              {/* SEARCH */}

              <div className="bg-white h-14 rounded-2xl mt-6 flex items-center px-5 text-gray-400 shadow-sm">

                Buscar restaurantes...

              </div>

              {/* CARDS */}

              <div className="mt-6 flex flex-col gap-5">

                <div className="bg-white rounded-3xl p-4 shadow-sm">

                  <div className="bg-gray-200 h-40 rounded-2xl" />

                  <div className="mt-4">

                    <h3 className="font-bold text-dark text-lg">
                      Burger House
                    </h3>

                    <p className="text-text text-sm mt-1">
                      Delivery • 20 min
                    </p>

                  </div>

                </div>

                <div className="bg-white rounded-3xl p-4 shadow-sm">

                  <div className="bg-gray-200 h-40 rounded-2xl" />

                  <div className="mt-4">

                    <h3 className="font-bold text-dark text-lg">
                      Pizza City
                    </h3>

                    <p className="text-text text-sm mt-1">
                      Fast delivery
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* FLOATING CARD */}

          <motion.div

            animate={{
              y: [0, -10, 0],
            }}

            transition={{
              repeat: Infinity,
              duration: 3,
            }}

            className="absolute left-0 top-24 bg-white rounded-3xl shadow-xl p-5 z-20"
          >

            <p className="font-bold text-dark">
              🍔 Burger House
            </p>

            <p className="text-text text-sm mt-1">
              Pedido entregado
            </p>

          </motion.div>

          {/* FLOATING CARD */}

          <motion.div

            animate={{
              y: [0, 10, 0],
            }}

            transition={{
              repeat: Infinity,
              duration: 4,
            }}

            className="absolute right-0 bottom-24 bg-white rounded-3xl shadow-xl p-5 z-20"
          >

            <p className="font-bold text-dark">
              🛵 Driver cerca
            </p>

            <p className="text-text text-sm mt-1">
              Tracking en vivo
            </p>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}