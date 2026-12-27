import { formatarData } from "@/compartilhado/datas";
import { EVOLUCAO, POSTURA } from "@/reavaliacoes/opcoesDaFicha";
import type { Reavaliacao } from "@/reavaliacoes/repositorioReavaliacoes";

const NAO_INFORMADO = "Não informado";

const descreverItens = (ficha: Reavaliacao) => [
  { nome: "Dor", resposta: ficha.dor_intensidade },
  { nome: "Melhora geral", resposta: ficha.melhora_geral },
  { nome: "Postura", resposta: ficha.postura && POSTURA[ficha.postura] },
  { nome: "Força", resposta: ficha.forca && EVOLUCAO[ficha.forca] },
  {
    nome: "Flexibilidade",
    resposta: ficha.flexibilidade && EVOLUCAO[ficha.flexibilidade],
  },
  {
    nome: "Equilíbrio",
    resposta: ficha.equilibrio && EVOLUCAO[ficha.equilibrio],
  },
  {
    nome: "Respiração",
    resposta: ficha.respiracao && EVOLUCAO[ficha.respiracao],
  },
];

export function ResumoDasFichas({ fichas }: { fichas: Reavaliacao[] }) {
  return fichas.map((ficha) => (
    <section key={ficha.id} className="resumo-da-ficha">
      <h2>{formatarData(ficha.data)}</h2>
      <dl className="resumo">
        {descreverItens(ficha).map(({ nome, resposta }) => (
          <div key={nome}>
            <dt>{nome}</dt>
            <dd>{resposta ?? NAO_INFORMADO}</dd>
          </div>
        ))}
      </dl>
    </section>
  ));
}
