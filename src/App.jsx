import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import ClientesPage from "./pages/Clientes";
import NegociosPage from "./pages/Negocios";
import DriversPage from "./pages/Drivers";
import ContactoPage from "./pages/Contacto";
import NosotrosPage from "./pages/NosotrosPage";
import PedirAhoraPage from "./pages/PedirAhoraPage";

export default function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<HomePage />} />

        <Route path="/clientes" element={<ClientesPage />} />

        <Route path="/negocios" element={<NegociosPage />} />

        <Route path="/drivers" element={<DriversPage />} />

        <Route path="/contacto" element={<ContactoPage />} />
        <Route path="/nosotros" element={<NosotrosPage />} />
        <Route path="/pedir-ahora" element={<PedirAhoraPage />} />

      </Routes>

    </BrowserRouter>
  );
}