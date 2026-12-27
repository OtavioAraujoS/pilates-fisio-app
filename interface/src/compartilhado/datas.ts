const IDIOMA_COM_DATA_ISO = "sv";

export const dataDeHoje = () =>
  new Date().toLocaleDateString(IDIOMA_COM_DATA_ISO);

export function calcularIdade(nascimento: string, dataAtual = dataDeHoje()) {
  const [anoNascimento, anoAtual] = [nascimento, dataAtual].map((data) =>
    Number(data.slice(0, 4)),
  );
  const [aniversario, mesEDiaAtual] = [nascimento, dataAtual].map((data) =>
    data.slice(5),
  );
  const aindaNaoFezAniversario = mesEDiaAtual < aniversario;
  return anoAtual - anoNascimento - (aindaNaoFezAniversario ? 1 : 0);
}

export const formatarData = (data: string) =>
  data.split("-").reverse().join("/");
