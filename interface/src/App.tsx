import type { Session } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { observarSessao } from './autenticacao/servicoAutenticacao'
import { TelaLogin } from './autenticacao/TelaLogin'
import { TelaFichaCliente } from './clientes/TelaFichaCliente'
import { TelaListaClientes } from './clientes/TelaListaClientes'
import { TelaInicio } from './inicio/TelaInicio'

export function App() {
  const [sessao, setSessao] = useState<Session | null>()

  useEffect(() => observarSessao(setSessao), [])

  if (sessao === undefined) return <p className="aviso">Carregando…</p>
  if (!sessao) return <TelaLogin />

  return (
    <Routes>
      <Route path="/" element={<TelaInicio />} />
      <Route path="/pilates" element={<TelaListaClientes key="pilates" area="pilates" />} />
      <Route path="/fisioterapia" element={<TelaListaClientes key="fisioterapia" area="fisioterapia" />} />
      <Route path="/clientes/novo" element={<TelaFichaCliente />} />
      <Route path="/clientes/:id" element={<TelaFichaCliente />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
