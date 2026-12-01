
import { Routes, Route } from 'react-router';

import Layout from './components/Layout.jsx';
import Inicio from './pages/Inicio.jsx';
import Recetas from './pages/Recetas.jsx';
import DetalleReceta from './pages/DetalleReceta.jsx';
import NoEncontrado from './pages/NoEncontrado.jsx';

import useNevera from './hooks/useNevera.js';

export default function App() {
  
  const { productos, agregarProducto } = useNevera();

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={
            <Inicio
              productos={productos}
              onAnadir={agregarProducto}
            />
          }
        />

        <Route
          path="/recetas"
          element={<Recetas />}
        />

        
        <Route
          path="/receta/:id"
          element={<DetalleReceta productos={productos} />}
        />


        <Route
          path="*"
          element={<NoEncontrado />}
        />
      </Route>
    </Routes>
  );
}
