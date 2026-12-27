import type { Area } from "@/clientes/repositorioClientes";

export const NOME_DA_ATIVIDADE: Record<Area, string> = {
  pilates: "Pilates",
  fisioterapia: "Fisioterapia",
};

const TODAS_AS_ATIVIDADES = Object.keys(NOME_DA_ATIVIDADE) as Area[];

export const atividadesDaCategoria = (categoria: string) =>
  TODAS_AS_ATIVIDADES.filter(
    (atividade) => categoria === "ambas" || categoria === atividade,
  );
