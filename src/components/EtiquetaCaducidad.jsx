import { estadoCaducidad, textoCaducidad } from '../utils/logica.js';

const CLASE_ESTADO = {
  'Caducado': 'tag--caducado',
  'Caduca pronto': 'tag--caduca-pronto',
  'En buen estado': 'tag--en-buen-estado',
};

export default function EtiquetaCaducidad({ dias }) {
  const estado = estadoCaducidad(dias);
  const texto = textoCaducidad(dias);
  const claseEstado = CLASE_ESTADO[estado] ?? 'tag--en-buen-estado';

  return (
    <span className={`tag ${claseEstado}`}>
      {texto}
    </span>
  );
}