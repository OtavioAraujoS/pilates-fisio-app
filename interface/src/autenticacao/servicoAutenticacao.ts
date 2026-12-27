import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/compartilhado/supabase";

export type ResultadoDoLogin = "sucesso" | "credenciais-invalidas" | "falha";

export async function entrar(
  email: string,
  senha: string,
): Promise<ResultadoDoLogin> {
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password: senha,
  });
  if (!error) return "sucesso";
  return error.code === "invalid_credentials"
    ? "credenciais-invalidas"
    : "falha";
}

export const sairSomenteDesteAparelho = () =>
  supabase.auth.signOut({ scope: "local" });

export function observarSessao(aoMudar: (sessao: Session | null) => void) {
  const { data } = supabase.auth.onAuthStateChange((_evento, sessao) =>
    aoMudar(sessao),
  );
  return () => data.subscription.unsubscribe();
}
