
import TarjetaReceta from './TarjetaReceta.jsx';

export default function ListaRecetas({ recetas }) {
  return (
    <div className="grid">
      {recetas.map((receta) => (
        <TarjetaReceta
          key={receta.id}
          receta={receta}
        />
      ))}
    </div>
  );
}
