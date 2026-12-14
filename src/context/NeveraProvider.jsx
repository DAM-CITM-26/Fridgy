import NeveraContext from './NeveraContext.js';
import useNevera from '../hooks/useNevera.js';
import useCompra from '../hooks/useCompra.js';

export default function NeveraProvider({ children }) {

  const nevera = useNevera();
  const compra = useCompra();

  return (
    <NeveraContext.Provider
      value={{
        ...nevera,
        ...compra
      }}
    >
      {children}
    </NeveraContext.Provider>
  );
}


