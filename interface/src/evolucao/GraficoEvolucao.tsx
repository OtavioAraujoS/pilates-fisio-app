import { formatarData } from "@/compartilhado/datas";
import {
  ALTURA,
  AREA,
  criarPosicaoDaData,
  escolherDatasDoEixo,
  LARGURA,
  posicaoDaNota,
  type PontoDaSerie,
} from "@/evolucao/geometriaDoGrafico";
import type { Reavaliacao } from "@/reavaliacoes/repositorioReavaliacoes";

const NOTAS_DO_EIXO = [0, 5, 10];

type PropriedadesDaSerie = {
  nome: string;
  classe: string;
  pontos: PontoDaSerie[];
  posicaoDaData: (data: string) => number;
};

function Serie({ nome, classe, pontos, posicaoDaData }: PropriedadesDaSerie) {
  const coordenadas = pontos.map(
    ({ data, nota }) => `${posicaoDaData(data)},${posicaoDaNota(nota)}`,
  );
  return (
    <g className={classe}>
      <polyline points={coordenadas.join(" ")} />
      {pontos.map(({ data, nota }) => (
        <circle
          key={data}
          cx={posicaoDaData(data)}
          cy={posicaoDaNota(nota)}
          r="5"
        >
          <title>{`${nome} em ${formatarData(data)}: ${nota}`}</title>
        </circle>
      ))}
    </g>
  );
}

const abreviarAno = (data: string) =>
  formatarData(data).replace(/20(\d\d)$/, "$1");

export function GraficoEvolucao({ fichas }: { fichas: Reavaliacao[] }) {
  const fichasEmOrdem = fichas.toSorted((uma, outra) =>
    uma.data.localeCompare(outra.data),
  );
  const datas = fichasEmOrdem.map((ficha) => ficha.data);
  const posicaoDaData = criarPosicaoDaData(datas);
  const dor = fichasEmOrdem.map(({ data, dor_intensidade }) => ({
    data,
    nota: dor_intensidade,
  }));
  const melhoraGeral = fichasEmOrdem.flatMap(({ data, melhora_geral }) =>
    melhora_geral === null ? [] : [{ data, nota: melhora_geral }],
  );

  return (
    <figure className="grafico">
      <figcaption>
        <span className="legenda-dor">Dor (menor é melhor)</span>
        <span className="legenda-melhora">Melhora geral (maior é melhor)</span>
      </figcaption>
      <svg
        viewBox={`0 0 ${LARGURA} ${ALTURA}`}
        role="img"
        aria-label="Notas de dor e melhora geral, de 0 a 10, por data de ficha"
      >
        {NOTAS_DO_EIXO.map((nota) => (
          <g key={nota}>
            <line
              x1={AREA.esquerda}
              x2={AREA.direita}
              y1={posicaoDaNota(nota)}
              y2={posicaoDaNota(nota)}
            />
            <text
              x={AREA.esquerda - 10}
              y={posicaoDaNota(nota) + 4}
              textAnchor="end"
            >
              {nota}
            </text>
          </g>
        ))}
        {escolherDatasDoEixo(datas, posicaoDaData).map((data) => (
          <text
            key={data}
            x={posicaoDaData(data)}
            y={ALTURA - 8}
            textAnchor="middle"
          >
            {abreviarAno(data)}
          </text>
        ))}
        <Serie
          nome="Dor"
          classe="serie-dor"
          pontos={dor}
          posicaoDaData={posicaoDaData}
        />
        <Serie
          nome="Melhora geral"
          classe="serie-melhora"
          pontos={melhoraGeral}
          posicaoDaData={posicaoDaData}
        />
      </svg>
    </figure>
  );
}
