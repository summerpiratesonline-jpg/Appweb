import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
      
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

           {/* LOGO */}
        <Link
          to="/"
          className="flex items-center gap-3"
        >

          <img
            src={logo}
            alt="Hudson Logo"
            className="w-12 h-12 object-contain"
            className="w-50 h-40"
          />

         

        </Link>

        {/* MENU */}
        <nav className="hidden md:flex items-center gap-10">

          <Link
            to="/"
            className="text-dark font-medium hover:text-primary transition"
          >
            Inicio
          </Link>

          <Link
            to="/clientes"
            className="text-dark font-medium hover:text-primary transition"
          >
            Clientes
          </Link>

          <Link
            to="/negocios"
            className="text-dark font-medium hover:text-primary transition"
          >
            Negocios
          </Link>

          <Link
            to="/drivers"
            className="text-dark font-medium hover:text-primary transition"
          >
            Drivers
          </Link>

          <Link
            to="/contacto"
            className="text-dark font-medium hover:text-primary transition"
          >
            Contacto
          </Link>

          <Link
  to="/nosotros"
  className="text-dark font-medium hover:text-primary transition"
>
  Nosotros
</Link>

        </nav>

        {/* BUTTON */}
       <button className="bg-primary text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
  Descargar App
</button>



      </div>
    </header>
  );
}