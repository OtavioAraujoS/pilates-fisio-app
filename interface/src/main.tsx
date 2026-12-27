import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "@/App";
import "@/estilos/base.css";
import "@/estilos/formularios.css";
import "@/estilos/botoes.css";
import "@/estilos/abertura.css";
import "@/estilos/listas.css";
import "@/estilos/frequencia.css";
import "@/estilos/pagamentos.css";
import "@/estilos/reavaliacoes.css";
import "@/estilos/evolucao.css";
import "@/estilos/impressao.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
