import { useEffect } from 'react';

export default function useTitle(titulo: string) {
  useEffect(() => {
    document.title = `${titulo} | CarvaDent Iquique`;
  }, [titulo]);
}
