export const TABELAS_DO_BACKUP = [
  "clientes",
  "exercicios",
  "treinos",
  "treino_exercicios",
  "sessoes",
  "pagamentos",
  "reavaliacoes",
] as const;

export type TabelaDoBackup = (typeof TABELAS_DO_BACKUP)[number];
