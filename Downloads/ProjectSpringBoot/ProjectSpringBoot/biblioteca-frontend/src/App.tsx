import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/NavBar";
import Biblioteca from "./pages/Biblioteca";
import Panel from "./pages/Panel";
import CV from "./pages/CV";
import DetalleLibro from "./pages/DetalleLibro";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Biblioteca />}
        />

        <Route
          path="/panel"
          element={<Panel />}
        />

        <Route
          path="/cv"
          element={<CV />}
        />
        <Route
         path="/libro/:id"
         element={<DetalleLibro />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;