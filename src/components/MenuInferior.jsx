
import { NavLink, useLocation } from 'react-router';

import nevera from '../images/nevera.png';
import recetas from '../images/recetas.png';
import calendario from '../images/calendario.png';

export default function MenuInferior() {
  const { pathname } = useLocation();

  return (
    <nav className="pestanas" aria-label="Menú principal">
      <NavLink
        to="/"
        end
        className={({ isActive }) => isActive ? 'activa' : ''}
        aria-label="Mi nevera"
      >
        <span>
          <img
            src={nevera}
            alt=""
            style={{ width: '30px', objectFit: 'cover' }}
          />
        </span>
      </NavLink>

      <NavLink
        to="/recetas"
        className={({ isActive }) =>
          isActive || pathname.startsWith('/receta/')
            ? 'activa'
            : ''
        }
        aria-label="Recetas"
      >
        <span>
          <img
            src={recetas}
            alt=""
            style={{ width: '30px', objectFit: 'cover' }}
          />
        </span>
      </NavLink>

      <button
        type="button"
        disabled
        aria-label="Compra"

      >
        <span>
          <img
            src={calendario}
            alt=""
            style={{ width: '30px', objectFit: 'cover' }}
          />
        </span>
      </button>
    </nav>
  );
}
