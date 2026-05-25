function buscarCurso(id) {
  // Imagine que isso acessa banco/API
    return { id, nome_curso: 'DS' };
}

module.exports = { buscarCurso };const { buscarUsuarioNoBanco } = require('./usuarioService');

