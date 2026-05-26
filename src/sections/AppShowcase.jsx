import { motion } from "framer-motion";

export default function AppShowcase() {

  return (

    <section className="relative py-36 px-6 overflow-hidden bg-gradient-to-b from-background to-secondary/40">

      {/* GLOW */}

      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-200 rounded-full blur-3xl opacity-20" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-300 rounded-full blur-3xl opacity-20" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADER */}

        <motion.div

          initial={{
            opacity: 0,
            y: 30,
          }}

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: 0.6,
          }}

          viewport={{
            once: true,
          }}

          className="text-center"
        >

          <p className="text-primary font-bold uppercase tracking-widest">

            Aplicación moderna

          </p>

          <h2 className="text-5xl lg:text-6xl font-black text-dark mt-5">

            Una experiencia
            diseñada para todos

          </h2>

          <p className="text-text text-xl mt-8 max-w-3xl mx-auto leading-relaxed">

            Clientes, repartidores y negocios conectados
            en una plataforma rápida, moderna y fácil de usar.

          </p>

        </motion.div>

        {/* MOCKUPS */}

        <div className="grid lg:grid-cols-3 gap-12 mt-28 items-center">

          {/* LEFT CARD */}

          <motion.div

            initial={{
              opacity: 0,
              x: -40,
            }}

            whileInView={{
              opacity: 1,
              x: 0,
            }}

            transition={{
              duration: 0.7,
            }}

            viewport={{
              once: true,
            }}

            className="bg-white/70 backdrop-blur-xl border border-white/50 rounded-[40px] p-8 shadow-2xl"
          >

            <div className="flex items-center justify-between">

              <div>

                <h3 className="font-black text-dark text-2xl">
                  Pedido Activo
                </h3>

                <p className="text-text mt-2">
                  Burger House
                </p>

              </div>

              <div className="text-5xl">
                🍔
              </div>

            </div>

            <div className="mt-10 bg-secondary rounded-3xl h-72 flex items-center justify-center text-7xl">

              🛵

            </div>

            <div className="mt-8">

              <div className="flex justify-between">

                <span className="text-text">
                  Estado
                </span>

                <span className="font-bold text-primary">
                  En camino
                </span>

              </div>

              <div className="w-full h-3 bg-gray-200 rounded-full mt-4 overflow-hidden">

                <div className="w-3/4 h-full bg-primary rounded-full" />

              </div>

            </div>

          </motion.div>

          {/* CENTER PHONE */}

          <motion.div

            initial={{
              opacity: 0,
              y: 40,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 0.7,
            }}

            viewport={{
              once: true,
            }}

            className="relative flex justify-center"
          >

            {/* PHONE */}

            <div className="bg-white rounded-[50px] p-4 w-[340px] shadow-[0_30px_80px_rgba(37,99,235,0.25)] border border-gray-100">

              {/* NOTCH */}

              <div className="w-32 h-6 bg-black rounded-full mx-auto mb-6" />

              {/* SCREEN */}

              <div className="rounded-[40px] overflow-hidden bg-background p-5">

                {/* HEADER */}

                <div className="flex justify-between items-center">

                  <div>

                    <h2 className="font-black text-dark text-2xl">
                      Hudson
                    </h2>

                    <p className="text-text text-sm">
                      Delivery App
                    </p>

                  </div>

                  <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center text-2xl">

                    🛵

                  </div>

                </div>

                {/* SEARCH */}

                <div className="bg-white rounded-2xl h-14 mt-6 flex items-center px-5 text-gray-400 shadow-sm">

                  Buscar comida...

                </div>

                {/* CATEGORIES */}

                <div className="flex gap-4 mt-6 overflow-hidden">

                  <div className="bg-primary text-white px-5 py-3 rounded-2xl whitespace-nowrap">
                    🍔 Burgers
                  </div>

                  <div className="bg-white px-5 py-3 rounded-2xl whitespace-nowrap">
                    🍕 Pizza
                  </div>

                  <div className="bg-white px-5 py-3 rounded-2xl whitespace-nowrap">
                    🍣 Sushi
                  </div>

                </div>

                {/* CARD */}

                <div className="bg-white rounded-3xl p-4 mt-6 shadow-sm">

                  <div className="bg-gray-200 h-44 rounded-2xl" />

                  <div className="mt-5">

                    <h3 className="font-black text-xl text-dark">
                      Burger House
                    </h3>

                    <p className="text-text mt-2">
                      Delivery gratis • 20 min
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* FLOATING */}

            <motion.div

              animate={{
                y: [0, -12, 0],
              }}

              transition={{
                duration: 3,
                repeat: Infinity,
              }}

              className="absolute -left-10 top-20 bg-white rounded-3xl p-5 shadow-2xl"
            >

              <p className="font-bold text-dark">
                ⭐ 4.9 Rating
              </p>

              <p className="text-text text-sm mt-1">
                +10K pedidos
              </p>

            </motion.div>

          </motion.div>

          {/* RIGHT */}

          <motion.div

            initial={{
              opacity: 0,
              x: 40,
            }}

            whileInView={{
              opacity: 1,
              x: 0,
            }}

            transition={{
              duration: 0.7,
            }}

            viewport={{
              once: true,
            }}

            className="bg-white/70 backdrop-blur-xl border border-white/50 rounded-[40px] p-8 shadow-2xl"
          >

            <div className="flex justify-between items-center">

              <div>

                <h3 className="font-black text-dark text-2xl">
                  Tracking Live
                </h3>

                <p className="text-text mt-2">
                  Driver cerca
                </p>

              </div>

              <div className="text-5xl">
                📍
              </div>

            </div>

            <div className="bg-secondary rounded-3xl h-72 mt-10 flex items-center justify-center text-7xl">

              🗺️

            </div>

            <div className="mt-8 space-y-5">

              <div className="flex justify-between">

                <span className="text-text">
                  Tiempo estimado
                </span>

                <span className="font-bold text-dark">
                  12 min
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-text">
                  Distancia
                </span>

                <span className="font-bold text-dark">
                  2.5 km
                </span>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}