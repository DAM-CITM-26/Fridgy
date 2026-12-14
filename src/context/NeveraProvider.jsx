import NeveraContext from './NeveraContext.js';
import useNevera from '../hooks/useNevera.js';

export default function NeveraProvider({ children }) {

  const nevera = useNevera();

  return (
    <NeveraContext.Provider value={nevera}>
      {children}
    </NeveraContext.Provider>
  );
}
