import { useParams } from "react-router";
import { EstruturaDaFicha } from "@/compartilhado/EstruturaDaFicha";
import { useVoltar } from "@/compartilhado/useVoltar";
import { GraficoEvolucao } from "@/evolucao/GraficoEvolucao";
import { ResumoDasFichas } from "@/evolucao/ResumoDasFichas";
import { useClienteEFichas } from "@/reavaliacoes/useClienteEFichas";

export function TelaEvolucao() {
  const voltar = useVoltar();
  const { dados, falhou } = useClienteEFichas(useParams().clienteId!);

  return (
    <EstruturaDaFicha
      titulo={dados?.cliente ? `Evolução – ${dados.cliente.nome}` : "Evolução"}
      carregado={Boolean(dados)}
      erro={falhou ? "Não foi possível carregar a evolução." : ""}
      aoVoltar={voltar}
    >
      {dados?.fichas.length === 0 && (
        <p className="aviso">Nenhuma reavaliação registrada.</p>
      )}
      {dados && dados.fichas.length > 0 && (
        <>
          <GraficoEvolucao fichas={dados.fichas} />
          <ResumoDasFichas fichas={dados.fichas} />
          <button onClick={() => window.print()}>Gerar PDF</button>
        </>
      )}
    </EstruturaDaFicha>
  );
}
