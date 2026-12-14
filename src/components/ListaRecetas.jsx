
import TarjetaReceta from './TarjetaReceta.jsx';
import styles from './ListaRecetas.module.css';

export default function ListaRecetas({ recetas }) {
  return (
    <div className={styles.rejilla}>
      {recetas.map((receta) => (
        <TarjetaReceta
          key={receta.id}
          receta={receta}
        />
      ))}
    </div>
  );
}
