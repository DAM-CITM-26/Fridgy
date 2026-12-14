import {
  estadoCaducidad,
  textoCaducidad
} from '../utils/logica.js';

import styles from './EtiquetaCaducidad.module.css';

const CLASE_ESTADO = {
  'Caducado': styles.caducado,
  'Caduca pronto': styles.caducaPronto,
  'En buen estado': styles.enBuenEstado
};

export default function EtiquetaCaducidad({ dias }) {
  const estado = estadoCaducidad(dias);
  const texto = textoCaducidad(dias);

  const claseEstado =
    CLASE_ESTADO[estado] ?? styles.enBuenEstado;

  return (
    <span className={`${styles.etiqueta} ${claseEstado}`}>
      {texto}
    </span>
  );
}