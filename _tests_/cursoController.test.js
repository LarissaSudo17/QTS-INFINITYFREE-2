const { buscarCurso } = require("../cursoController");

function obterNomeCurso(id) {
    const usuario = buscarCurso(id);
    return curso.nome;
}

module.exports = { obterNomeCurso };