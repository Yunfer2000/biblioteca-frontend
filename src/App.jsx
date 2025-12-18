import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Reserva from "./pages/Reserva";
import Confirmacion from "./pages/Confirmacion";
import Comprobante from "./pages/Comprobante";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Reserva de libros */}
        <Route path="/reserva" element={<Reserva />} />

        {/* Confirmación */}
        <Route path="/confirmacion" element={<Confirmacion />} />

        {/* Comprobante */}
        <Route path="/comprobante" element={<Comprobante />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
