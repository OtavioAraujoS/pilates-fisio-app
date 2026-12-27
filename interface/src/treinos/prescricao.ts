export type Prescricao = {
  series: number | null;
  repeticoes: number | null;
  frequencia: string | null;
};

export const prescricaoEstaVazia = ({
  series,
  repeticoes,
  frequencia,
}: Prescricao) => !series && !repeticoes && !frequencia;

const contar = (quantidade: number, singular: string, plural: string) =>
  `${quantidade} ${quantidade === 1 ? singular : plural}`;

export const descreverPrescricao = ({
  series,
  repeticoes,
  frequencia,
}: Prescricao) =>
  [
    series && contar(series, "série", "séries"),
    repeticoes && contar(repeticoes, "repetição", "repetições"),
    frequencia,
  ]
    .filter(Boolean)
    .join(" • ");

export const MENSAGEM_PRESCRICAO_VAZIA =
  "Preencha séries, repetições ou frequência.";
