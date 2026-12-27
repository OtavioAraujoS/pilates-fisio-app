import {
  CampoDeEscolha,
  CampoDeNota,
  CampoDeTexto,
} from "@/reavaliacoes/CamposDaFicha";
import {
  DOR_MELHOROU,
  EVOLUCAO,
  FACILIDADES,
  POSTURA,
  SIM_OU_NAO,
} from "@/reavaliacoes/opcoesDaFicha";
import type { Reavaliacao } from "@/reavaliacoes/repositorioReavaliacoes";

type PropriedadesDaSecao = { ficha?: Reavaliacao };

export const SecaoDor = ({ ficha }: PropriedadesDaSecao) => (
  <section>
    <h2>1. Dor</h2>
    <CampoDeNota
      rotulo="Intensidade de 0 (sem dor) a 10"
      nome="dor_intensidade"
      valorInicial={ficha?.dor_intensidade}
      obrigatorio
    />
    <CampoDeTexto
      rotulo="Onde?"
      nome="dor_local"
      valorInicial={ficha?.dor_local}
    />
    <CampoDeEscolha
      rotulo="Melhorou?"
      nome="dor_melhora"
      valorInicial={ficha?.dor_melhora}
      opcoes={DOR_MELHOROU}
    />
  </section>
);

export const SecaoPostura = ({ ficha }: PropriedadesDaSecao) => (
  <section>
    <h2>2. Postura</h2>
    <CampoDeEscolha
      rotulo="Como sente a postura hoje?"
      nome="postura"
      valorInicial={ficha?.postura}
      opcoes={POSTURA}
    />
    <CampoDeTexto
      rotulo="O que mais melhorou?"
      nome="postura_melhorou"
      valorInicial={ficha?.postura_melhorou}
    />
    <CampoDeTexto
      rotulo="Observação do fisio"
      nome="postura_observacao"
      valorInicial={ficha?.postura_observacao}
    />
  </section>
);

export const SecaoDiaADia = ({ ficha }: PropriedadesDaSecao) => (
  <section>
    <h2>3. Funcionalidade / dia a dia</h2>
    <fieldset>
      <legend>Consegue fazer com mais facilidade?</legend>
      {Object.entries(FACILIDADES).map(([valor, texto]) => (
        <label key={valor} className="opcao-marcavel">
          <input
            type="checkbox"
            name="facilidades"
            value={valor}
            defaultChecked={ficha?.facilidades.includes(valor)}
          />
          {texto}
        </label>
      ))}
    </fieldset>
    <CampoDeTexto
      rotulo="O que ainda tem dificuldade?"
      nome="dificuldades"
      valorInicial={ficha?.dificuldades}
    />
  </section>
);

export const SecaoPilates = ({ ficha }: PropriedadesDaSecao) => (
  <section>
    <h2>4. Pilates</h2>
    <CampoDeEscolha
      rotulo="Força"
      nome="forca"
      valorInicial={ficha?.forca}
      opcoes={EVOLUCAO}
    />
    <CampoDeEscolha
      rotulo="Flexibilidade"
      nome="flexibilidade"
      valorInicial={ficha?.flexibilidade}
      opcoes={EVOLUCAO}
    />
    <CampoDeEscolha
      rotulo="Equilíbrio"
      nome="equilibrio"
      valorInicial={ficha?.equilibrio}
      opcoes={EVOLUCAO}
    />
    <CampoDeEscolha
      rotulo="Respiração"
      nome="respiracao"
      valorInicial={ficha?.respiracao}
      opcoes={EVOLUCAO}
    />
  </section>
);

function descreverQuerContinuar(querContinuar?: boolean | null) {
  if (querContinuar == null) return null;
  return querContinuar ? "sim" : "nao";
}

export const SecaoGeral = ({ ficha }: PropriedadesDaSecao) => (
  <section>
    <h2>5. Geral</h2>
    <CampoDeNota
      rotulo="De 0 a 10, quanto melhorou no geral?"
      nome="melhora_geral"
      valorInicial={ficha?.melhora_geral}
    />
    <CampoDeEscolha
      rotulo="Quer continuar?"
      nome="quer_continuar"
      valorInicial={descreverQuerContinuar(ficha?.quer_continuar)}
      opcoes={SIM_OU_NAO}
    />
    <CampoDeTexto
      rotulo="Próximo objetivo"
      nome="proximo_objetivo"
      valorInicial={ficha?.proximo_objetivo}
    />
  </section>
);
