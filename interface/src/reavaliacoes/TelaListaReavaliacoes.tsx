import { Link, useParams } from "react-router";
import { formatarData } from "@/compartilhado/datas";
import { EstruturaDaFicha } from "@/compartilhado/EstruturaDaFicha";
import { useVoltar } from "@/compartilhado/useVoltar";
import type { Reavaliacao } from "@/reavaliacoes/repositorioReavaliacoes";
import { useClienteEFichas } from "@/reavaliacoes/useClienteEFichas";

const descreverNotas = ({ dor_intensidade, melhora_geral }: Reavaliacao) =>
  melhora_geral === null
    ? `Dor ${dor_intensidade}`
    : `Dor ${dor_intensidade} • Melhora geral ${melhora_geral}`;

export function TelaListaReavaliacoes() {
  const clienteId = useParams().clienteId!;
  const enderecoDasFichas = `/clientes/${clienteId}/reavaliacoes`;
  const voltar = useVoltar();
  const { dados, falhou } = useClienteEFichas(clienteId);

  return (
    <EstruturaDaFicha
      titulo={
        dados?.cliente ? `Reavaliações – ${dados.cliente.nome}` : "Reavaliações"
      }
      carregado={Boolean(dados)}
      erro={falhou ? "Não foi possível carregar as reavaliações." : ""}
      aoVoltar={voltar}
    >
      {dados?.fichas.length === 0 && (
        <p className="aviso">Nenhuma reavaliação registrada.</p>
      )}
      <ul className="lista">
        {dados?.fichas.map((ficha) => (
          <li key={ficha.id}>
            <Link to={`${enderecoDasFichas}/${ficha.id}`}>
              <span>
                {formatarData(ficha.data)}
                <small>{descreverNotas(ficha)}</small>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        className="botao-adicionar"
        to={`${enderecoDasFichas}/nova`}
        aria-label="Adicionar reavaliação"
      >
        +
      </Link>
    </EstruturaDaFicha>
  );
}
