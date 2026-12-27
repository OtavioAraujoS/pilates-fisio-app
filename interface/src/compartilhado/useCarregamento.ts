import { useCallback, useEffect, useState } from "react";

export function useCarregamento<Dados>(buscarDados: () => Promise<Dados>) {
  const [dados, setDados] = useState<Dados>();
  const [falhou, setFalhou] = useState(false);

  const recarregar = useCallback(async () => {
    try {
      setDados(await buscarDados());
      setFalhou(false);
    } catch {
      setFalhou(true);
    }
  }, [buscarDados]);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  return { dados, falhou, recarregar };
}
