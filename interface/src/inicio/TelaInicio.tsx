import { Link } from "react-router";
import { sairSomenteDesteAparelho } from "@/autenticacao/servicoAutenticacao";
import { BotaoBackup } from "@/backup/BotaoBackup";
import { BotaoImportarBackup } from "@/backup/BotaoImportarBackup";

export function TelaInicio() {
  return (
    <main className="abertura">
      <img src="/icone-192.png" alt="" width="96" height="96" />
      <h1>Pilates & Fisioterapia</h1>
      <p>Movimento • Saúde • Bem-estar</p>
      <Link className="botao" to="/pilates">
        Pilates
      </Link>
      <Link className="botao botao-claro" to="/fisioterapia">
        Fisioterapia
      </Link>
      <Link className="botao botao-claro" to="/exercicios">
        Exercícios
      </Link>
      <BotaoBackup />
      <BotaoImportarBackup />
      <button className="botao-texto" onClick={sairSomenteDesteAparelho}>
        Sair
      </button>
    </main>
  );
}
