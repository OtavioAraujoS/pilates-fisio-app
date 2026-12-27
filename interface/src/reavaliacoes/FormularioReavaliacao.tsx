import { useState, type ReactNode, type SubmitEvent } from "react";
import { dataDeHoje } from "@/compartilhado/datas";
import { CampoDeTexto } from "@/reavaliacoes/CamposDaFicha";
import { lerFicha } from "@/reavaliacoes/lerFicha";
import type {
  DadosDaFicha,
  Reavaliacao,
} from "@/reavaliacoes/repositorioReavaliacoes";
import { ResumoAteAData } from "@/reavaliacoes/ResumoAteAData";
import {
  SecaoDiaADia,
  SecaoDor,
  SecaoGeral,
  SecaoPilates,
  SecaoPostura,
} from "@/reavaliacoes/SecoesDaFicha";

type PropriedadesDoFormulario = {
  clienteId: string;
  fichaInicial?: Reavaliacao;
  aoEnviar: (ficha: DadosDaFicha) => void;
  children: ReactNode;
};

export function FormularioReavaliacao({
  clienteId,
  fichaInicial,
  aoEnviar,
  children,
}: PropriedadesDoFormulario) {
  const [data, setData] = useState(fichaInicial?.data ?? dataDeHoje());

  function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    aoEnviar(lerFicha(new FormData(evento.currentTarget)));
  }

  return (
    <form onSubmit={enviar}>
      <label>
        Data
        <input
          name="data"
          type="date"
          max={dataDeHoje()}
          value={data}
          onChange={(evento) => setData(evento.target.value)}
          required
        />
      </label>
      <CampoDeTexto
        rotulo="Fisioterapeuta"
        nome="fisioterapeuta"
        valorInicial={fichaInicial?.fisioterapeuta}
        obrigatorio
      />
      {data && <ResumoAteAData key={data} clienteId={clienteId} data={data} />}
      <SecaoDor ficha={fichaInicial} />
      <SecaoPostura ficha={fichaInicial} />
      <SecaoDiaADia ficha={fichaInicial} />
      <SecaoPilates ficha={fichaInicial} />
      <SecaoGeral ficha={fichaInicial} />
      {children}
    </form>
  );
}
