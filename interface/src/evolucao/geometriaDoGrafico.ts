export const LARGURA = 360;
export const ALTURA = 220;
export const AREA = { esquerda: 28, direita: 332, topo: 12, base: 188 };
export const NOTA_MAXIMA = 10;

const DISTANCIA_MINIMA_ENTRE_DATAS = 60;

export type PontoDaSerie = { data: string; nota: number };

export const posicaoDaNota = (nota: number) =>
  AREA.base - (nota / NOTA_MAXIMA) * (AREA.base - AREA.topo);

export function criarPosicaoDaData(datasEmOrdem: string[]) {
  const inicio = Date.parse(datasEmOrdem[0]);
  const duracao = Date.parse(datasEmOrdem[datasEmOrdem.length - 1]) - inicio;
  const largura = AREA.direita - AREA.esquerda;
  return (data: string) =>
    duracao === 0
      ? AREA.esquerda + largura / 2
      : AREA.esquerda + ((Date.parse(data) - inicio) / duracao) * largura;
}

export function escolherDatasDoEixo(
  datasEmOrdem: string[],
  posicaoDaData: (data: string) => number,
) {
  const ultima = datasEmOrdem[datasEmOrdem.length - 1];
  const escolhidas: string[] = [];
  for (const data of datasEmOrdem.slice(0, -1)) {
    const anterior = escolhidas.at(-1);
    const longeDaAnterior =
      !anterior ||
      posicaoDaData(data) - posicaoDaData(anterior) >=
        DISTANCIA_MINIMA_ENTRE_DATAS;
    const longeDaUltima =
      posicaoDaData(ultima) - posicaoDaData(data) >=
      DISTANCIA_MINIMA_ENTRE_DATAS;
    if (longeDaAnterior && longeDaUltima) escolhidas.push(data);
  }
  return [...escolhidas, ultima];
}
