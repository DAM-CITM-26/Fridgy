import styles from './Vacio.module.css';

export default function Vacio({ icono, imagen, texto }) {
  return (
    <div className={styles.vacio}>
      {imagen ? (
        <img src={imagen} alt="" className={styles.imagen} aria-hidden="true" />
      ) : (
        <p className={styles.icono} aria-hidden="true">
          {icono}
        </p>
      )}

      <p>{texto}</p>
    </div>
  );
}