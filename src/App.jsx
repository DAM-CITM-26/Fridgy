import { Routes, Route } from 'react-router';

import Compra from './pages/Compra.jsx';
import Layout from './components/Layout.jsx';
import Inicio from './pages/Inicio.jsx';
import Recetas from './pages/Recetas.jsx';
import DetalleReceta from './pages/DetalleReceta.jsx';
import NoEncontrado from './pages/NoEncontrado.jsx';

export default function App() {

  return (
    <Routes>
      <Route element={<Layout />}>

        <Route
          path="/"
          element={<Inicio />}
        />

        <Route
          path="/recetas"
          element={<Recetas />}
        />

        <Route
          path="/receta/:id"
          element={<DetalleReceta />}
        />

        <Route
          path="*"
          element={<NoEncontrado />}
        />

        <Route
          path="/compra"
          element={<Compra />}
        />

      </Route>
    </Routes>
  );
}
