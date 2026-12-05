import { createContext, useEffect, useState } from 'react';
import { createPieces } from '../three/pieces.js';

export const PiecesContext = createContext(null);

// Owns the shared renderer that draws the 3D models into every product card.
export function PiecesProvider({ reduce, children }) {
  const [api, setApi] = useState(null);
  useEffect(() => {
    const pieces = createPieces({ reduce });
    setApi(pieces);
    return () => {
      if (pieces) pieces.dispose();
      setApi(null);
    };
  }, [reduce]);
  return <PiecesContext.Provider value={api}>{children}</PiecesContext.Provider>;
}
