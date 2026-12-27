import type { Session } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router";
import { observarSessao } from "@/autenticacao/servicoAutenticacao";
import { TelaLogin } from "@/autenticacao/TelaLogin";
import { TelaFichaCliente } from "@/clientes/TelaFichaCliente";
import { TelaListaClientes } from "@/clientes/TelaListaClientes";
import { TelaEvolucao } from "@/evolucao/TelaEvolucao";
import { TelaFichaExercicio } from "@/exercicios/TelaFichaExercicio";
import { TelaListaExercicios } from "@/exercicios/TelaListaExercicios";
import { TelaFrequencia } from "@/frequencia/TelaFrequencia";
import { TelaInicio } from "@/inicio/TelaInicio";
import { TelaPagamentos } from "@/pagamentos/TelaPagamentos";
import { TelaFichaReavaliacao } from "@/reavaliacoes/TelaFichaReavaliacao";
import { TelaListaReavaliacoes } from "@/reavaliacoes/TelaListaReavaliacoes";
import { TelaEditarItem } from "@/treinos/TelaEditarItem";
import { TelaNovoItem } from "@/treinos/TelaNovoItem";
import { TelaTreinoDoMes } from "@/treinos/TelaTreinoDoMes";

export function App() {
  const [sessao, setSessao] = useState<Session | null>();

  useEffect(() => observarSessao(setSessao), []);

  if (sessao === undefined) return <p className="aviso">Carregando…</p>;
  if (!sessao) return <TelaLogin />;

  return (
    <Routes>
      <Route path="/" element={<TelaInicio />} />
      <Route
        path="/pilates"
        element={<TelaListaClientes key="pilates" area="pilates" />}
      />
      <Route
        path="/fisioterapia"
        element={<TelaListaClientes key="fisioterapia" area="fisioterapia" />}
      />
      <Route path="/clientes/novo" element={<TelaFichaCliente />} />
      <Route path="/clientes/:id" element={<TelaFichaCliente />} />
      <Route
        path="/clientes/:clienteId/treinos"
        element={<TelaTreinoDoMes />}
      />
      <Route
        path="/clientes/:clienteId/treinos/:mes/itens/novo"
        element={<TelaNovoItem />}
      />
      <Route
        path="/clientes/:clienteId/treinos/:mes/itens/:itemId"
        element={<TelaEditarItem />}
      />
      <Route
        path="/clientes/:clienteId/frequencia"
        element={<TelaFrequencia />}
      />
      <Route
        path="/clientes/:clienteId/pagamentos"
        element={<TelaPagamentos />}
      />
      <Route
        path="/clientes/:clienteId/reavaliacoes"
        element={<TelaListaReavaliacoes />}
      />
      <Route
        path="/clientes/:clienteId/reavaliacoes/nova"
        element={<TelaFichaReavaliacao />}
      />
      <Route
        path="/clientes/:clienteId/reavaliacoes/:reavaliacaoId"
        element={<TelaFichaReavaliacao />}
      />
      <Route path="/clientes/:clienteId/evolucao" element={<TelaEvolucao />} />
      <Route path="/exercicios" element={<TelaListaExercicios />} />
      <Route path="/exercicios/novo" element={<TelaFichaExercicio />} />
      <Route path="/exercicios/:id" element={<TelaFichaExercicio />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
