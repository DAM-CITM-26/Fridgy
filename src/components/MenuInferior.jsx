import { NavLink, useLocation } from 'react-router';

import nevera from '../images/nevera.png';
import recetas from '../images/recetas.png';
import calendario from '../images/calendario.png';

import styles from './MenuInferior.module.css';

export default function MenuInferior() {
  const { pathname } = useLocation();

  return (
    <nav
      className={styles.pestanas}
      aria-label="Menú principal"
    >
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `${styles.enlace} ${
            isActive ? styles.activa : ''
          }`
        }
        aria-label="Mi nevera"
      >
        <span className={styles.icono}>
          <img
            src={nevera}
            alt=""
            className={styles.imagen}
          />
        </span>
      </NavLink>

      <NavLink
        to="/recetas"
        className={({ isActive }) =>
          `${styles.enlace} ${
            isActive || pathname.startsWith('/receta/')
              ? styles.activa
              : ''
          }`
        }
        aria-label="Recetas"
      >
        <span className={styles.icono}>
          <img
            src={recetas}
            alt=""
            className={styles.imagen}
          />
        </span>
      </NavLink>

      <NavLink
        to="/compra"
        className={({ isActive }) =>
          `${styles.enlace} ${
            isActive ? styles.activa : ''
          }`
        }
        aria-label="Lista de la compra"
      >
        <span className={styles.icono}>
          <img
            src={calendario}
            alt=""
            className={styles.imagen}
          />
        </span>
      </NavLink>
    </nav>
  );
}
