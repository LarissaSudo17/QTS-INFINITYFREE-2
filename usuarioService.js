function buscarUsuarioNoBanco(id) {
  // Imagine que isso acessa banco/API
    return { id, nome: 'João Mockado' };
}

module.exports = { buscarUsuarioNoBanco };

test('exemplo com jest.fn', () => {
    const funcaoFalsa = jest.fn();
    funcaoFalsa.mockReturnValue(10);

    expect(funcaoFalsa()).toBe(10);
    expect(funcaoFalsa).toHaveBeenCalled();
});