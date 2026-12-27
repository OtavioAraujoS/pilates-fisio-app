import { useState, type SubmitEvent } from "react";
import {
  entrar,
  type ResultadoDoLogin,
} from "@/autenticacao/servicoAutenticacao";

const MENSAGEM_POR_RESULTADO: Record<ResultadoDoLogin, string> = {
  sucesso: "",
  "credenciais-invalidas": "E-mail ou senha incorretos.",
  falha: "Não foi possível entrar. Verifique a conexão e tente de novo.",
};

export function TelaLogin() {
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviarLogin(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = new FormData(evento.currentTarget);
    setErro("");
    setEnviando(true);
    const resultado = await entrar(
      String(formulario.get("email")),
      String(formulario.get("senha")),
    );
    setEnviando(false);
    setErro(MENSAGEM_POR_RESULTADO[resultado]);
  }

  return (
    <main className="abertura">
      <img src="/icone-192.png" alt="" width="96" height="96" />
      <h1>Pilates & Fisioterapia</h1>
      <p>Movimento • Saúde • Bem-estar</p>
      <form onSubmit={enviarLogin}>
        <label>
          E-mail
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          Senha
          <input
            name="senha"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>
        {erro && (
          <p className="erro" role="alert">
            {erro}
          </p>
        )}
        <button disabled={enviando}>{enviando ? "Entrando…" : "Entrar"}</button>
      </form>
    </main>
  );
}
