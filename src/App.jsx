import Inicio from './pages/Inicio.jsx';
import MenuInferior from './components/MenuInferior.jsx';
import useNevera from './hooks/useNevera.js';

export default function App() {
  const { productos, agregarProducto } = useNevera();

  return (
    <>
      <header className="cabecera">
        <h1>Fridgy</h1>
      </header>

      <main className="fridgy-contenido">
        <Inicio
          productos={productos}
          onAnadir={agregarProducto}
        />
      </main>

      <MenuInferior />
    </>
  );
}