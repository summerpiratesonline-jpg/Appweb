import { motion } from "framer-motion";

export default function HowItWorks() {

  const items = [
    {
      emoji: "📱",
      title: "Ordena Fácil",
      text: "Explora restaurantes y realiza pedidos en segundos desde la app.",
    },

    {
      emoji: "🛵",
      title: "Delivery Rápido",
      text: "Nuestros repartidores entregan tu orden en tiempo real.",
    },

    {
      emoji: "🍔",
      title: "Disfruta",
      text: "Recibe tu comida caliente y disfruta sin complicaciones.",
    },
  ];

  return (

    <section className="py-32 px-6 bg-white">

      <div className="max-w-7xl mx-auto">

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
            Cómo funciona
          </p>

          <h2 className="text-5xl font-black text-dark mt-5">
            Delivery simple y rápido
          </h2>

          <p className="text-text text-xl mt-6 max-w-2xl mx-auto leading-relaxed">

            Una experiencia moderna diseñada
            para clientes, negocios y repartidores.

          </p>

        </motion.div>

        {/* CARDS */}

        <div className="grid md:grid-cols-3 gap-10 mt-24">

          {items.map((item, index) => (

            <motion.div

              key={index}

              initial={{
                opacity: 0,
                y: 40,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}

              viewport={{
                once: true,
              }}

              whileHover={{
                y: -10,
              }}

              className="bg-background rounded-[32px] p-10 shadow-sm border border-gray-100 hover:shadow-xl transition"
            >

              {/* ICON */}

              <div className="w-24 h-24 rounded-3xl bg-secondary flex items-center justify-center text-5xl">

                {item.emoji}

              </div>

              {/* TITLE */}

              <h3 className="text-3xl font-black text-dark mt-8">

                {item.title}

              </h3>

              {/* TEXT */}

              <p className="text-text text-lg leading-relaxed mt-5">

                {item.text}

              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}