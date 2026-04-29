function maiornumero(a, b) {
  if (a>b) {
    return a
  }
   else {
    return b
  }
}

function mensagemBoasVindas(nome) {
  return `Olá, ${nome}!`;
}

module.exports = {maiornumero, mensagemBoasVindas };