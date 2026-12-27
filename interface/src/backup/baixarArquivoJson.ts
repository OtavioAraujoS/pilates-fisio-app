export function baixarArquivoJson(nome: string, conteudo: unknown) {
  const arquivo = new Blob([JSON.stringify(conteudo, null, 2)], {
    type: "application/json",
  });
  const endereco = URL.createObjectURL(arquivo);
  const link = document.createElement("a");
  link.href = endereco;
  link.download = nome;
  link.click();
  setTimeout(() => URL.revokeObjectURL(endereco), 60_000);
}
