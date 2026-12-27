import { useLocation, useNavigate } from "react-router";

export function useVoltar() {
  const navegar = useNavigate();
  const abriuDiretoPeloEndereco = useLocation().key === "default";
  return () => (abriuDiretoPeloEndereco ? navegar("/") : navegar(-1));
}
