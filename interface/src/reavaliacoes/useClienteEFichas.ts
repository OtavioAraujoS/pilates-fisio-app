import { useCallback } from "react";
import { buscarCliente } from "@/clientes/repositorioClientes";
import { useCarregamento } from "@/compartilhado/useCarregamento";
import { listarReavaliacoes } from "@/reavaliacoes/repositorioReavaliacoes";

export function useClienteEFichas(clienteId: string) {
  const buscarClienteEFichas = useCallback(async () => {
    const [cliente, fichas] = await Promise.all([
      buscarCliente(clienteId),
      listarReavaliacoes(clienteId),
    ]);
    return { cliente, fichas };
  }, [clienteId]);

  return useCarregamento(buscarClienteEFichas);
}
