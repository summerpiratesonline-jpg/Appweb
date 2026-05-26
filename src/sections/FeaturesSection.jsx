import {
  MapPinned,
  ShieldCheck,
  Store,
  Clock3,
  CreditCard,
  Smartphone,
} from "lucide-react";

import { motion } from "framer-motion";

export default function FeaturesSection() {

  const features = [

    {
      icon: <MapPinned size={34} />,
      title: "Tracking en vivo",
      text: "Sigue tu pedido en tiempo real desde que sale hasta que llega.",
    },

    {
      icon: <Store size={34} />,
      title: "Multi negocios",
      text: "Restaurantes, supermercados y tiendas en una sola app.",
    },

    {
      icon: <Clock3 size={34} />,
      title: "Delivery rápido",
      text: "Optimización inteligente para entregas más rápidas.",
    },

    {
      icon: <ShieldCheck size={34} />,
      title: "Pagos seguros",
      text: "Transacciones protegidas y sistema confiable.",
    },

    {
      icon: <Smartphone size={34} />,
      title: "App moderna",
      text: "Diseño intuitivo y experiencia fluida para todos.",
    },

    {
      icon: <CreditCard size={34} />,
      title: "Múltiples pagos",
      text: "Tarjetas, efectivo y métodos digitales disponibles.",
    },

  ];

  return (

    <section className="relative py-32 px-6 overflow-hidden">

      {/* GLOW */}

      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100 rounded-full blur-3xl opacity-30" />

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

            Características

          </p>

          <h2 className="text-5xl font-black text-dark mt-5">

            Todo lo que necesitas
            en una plataforma

          </h2>

          <p className="text-text text-xl mt-6 max-w-3xl mx-auto leading-relaxed">

            Diseñado para ofrecer una experiencia
            moderna, rápida y confiable tanto para
            clientes como para negocios y repartidores.

          </p>

        </motion.div>

        {/* GRID */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-24">

          {features.map((item, index) => (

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
                duration: 0.5,
                delay: index * 0.1,
              }}

              viewport={{
                once: true,
              }}

              whileHover={{
                y: -10,
              }}

              className="bg-white rounded-[32px] p-10 shadow-sm border border-gray-100 hover:shadow-2xl transition"
            >

              {/* ICON */}

              <div className="w-20 h-20 rounded-3xl bg-secondary text-primary flex items-center justify-center">

                {item.icon}

              </div>

              {/* TITLE */}

              <h3 className="text-2xl font-black text-dark mt-8">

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