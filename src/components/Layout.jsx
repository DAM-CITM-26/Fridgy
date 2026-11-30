
import { Outlet } from 'react-router';
import MenuInferior from './MenuInferior.jsx';

export default function Layout() {
  return (
    <>
      <header className="cabecera">
        <h1>Fridgy</h1>
      </header>

      <main className="fridgy-contenido">
        <Outlet />
      </main>

      <MenuInferior />
    </>
  );
}
