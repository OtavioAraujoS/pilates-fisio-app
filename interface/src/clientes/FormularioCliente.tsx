import type { ReactNode, SubmitEvent } from "react";
import { calcularIdade, dataDeHoje } from "@/compartilhado/datas";
import type { Cliente, NovoCliente } from "@/clientes/repositorioClientes";

type PropriedadesDoFormulario = {
  clienteInicial?: Cliente;
  areaInicial?: string;
  aoEnviar: (cliente: NovoCliente) => void;
  children: ReactNode;
};

function lerCliente(formulario: FormData): NovoCliente {
  const lerCampo = (campo: string) => String(formulario.get(campo)).trim();
  return {
    nome: lerCampo("nome"),
    sexo: lerCampo("sexo"),
    contato: lerCampo("contato"),
    categoria: lerCampo("categoria"),
    nascimento: lerCampo("nascimento") || null,
    diagnostico: lerCampo("diagnostico") || null,
  };
}

export function FormularioCliente({
  clienteInicial,
  areaInicial,
  aoEnviar,
  children,
}: PropriedadesDoFormulario) {
  function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    aoEnviar(lerCliente(new FormData(evento.currentTarget)));
  }

  return (
    <form onSubmit={enviar}>
      <label>
        Nome
        <input name="nome" defaultValue={clienteInicial?.nome} required />
      </label>
      <label>
        Sexo
        <select name="sexo" defaultValue={clienteInicial?.sexo ?? ""} required>
          <option value="" disabled>
            Escolha
          </option>
          <option value="feminino">Feminino</option>
          <option value="masculino">Masculino</option>
          <option value="outro">Outro</option>
        </select>
      </label>
      <label>
        Contato
        <input name="contato" defaultValue={clienteInicial?.contato} required />
      </label>
      <label>
        Atividade
        <select
          name="categoria"
          defaultValue={clienteInicial?.categoria ?? areaInicial ?? ""}
          required
        >
          <option value="" disabled>
            Escolha
          </option>
          <option value="pilates">Pilates</option>
          <option value="fisioterapia">Fisioterapia</option>
          <option value="ambas">Pilates e Fisioterapia</option>
        </select>
      </label>
      <label>
        Nascimento (opcional)
        <input
          name="nascimento"
          type="date"
          max={dataDeHoje()}
          defaultValue={clienteInicial?.nascimento ?? ""}
        />
        {clienteInicial?.nascimento && (
          <small>{calcularIdade(clienteInicial.nascimento)} anos</small>
        )}
      </label>
      <label>
        Diagnóstico (opcional)
        <input
          name="diagnostico"
          defaultValue={clienteInicial?.diagnostico ?? ""}
        />
      </label>
      {children}
    </form>
  );
}
