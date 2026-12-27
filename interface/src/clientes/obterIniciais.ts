export function obterIniciais(nome: string) {
  const [primeiroNome, ...demaisNomes] = nome.trim().split(/\s+/);
  const ultimoNome = demaisNomes.at(-1) ?? "";
  return (primeiroNome.charAt(0) + ultimoNome.charAt(0)).toUpperCase();
}
