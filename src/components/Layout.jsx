import { Outlet } from 'react-router';

import MenuInferior from './MenuInferior.jsx';

import styles from './Layout.module.css';

export default function Layout() {
  return (
    <>
      <header className={styles.cabecera}>
        <h1>Fridgy</h1>
      </header>

      <main className={styles.contenido}>
        <Outlet />
      </main>

      <MenuInferior />
    </>
  );
}
