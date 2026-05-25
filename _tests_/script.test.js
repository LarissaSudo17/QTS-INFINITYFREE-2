const { maiornumero, mensagemBoasVindas } = require('../script');

test('maior número', () => {
  expect(maiornumero(2, 3)).toBe(3);
});

test('mensagem de boas vindas', () => {
  expect(mensagemBoasVindas('Larissa')).toBe('Olá, Larissa!');
});