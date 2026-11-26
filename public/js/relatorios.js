// Exercício 4 — processamento de arrays com filter, map, reduce, sort e forEach.
const listarAprovados = (alunos) => alunos.filter((aluno) => aluno.isAprovado());

const calcularMedia = (valores) => valores.length === 0 ? null : valores.reduce((soma, valor) => soma + valor, 0) / valores.length;

const mediaNotas = (alunos) => calcularMedia(alunos.map((aluno) => aluno.notaFinal));
const mediaIdades = (alunos) => calcularMedia(alunos.map((aluno) => aluno.idade));

// map cria um novo array, evitando reordenar a lista original de alunos.
const nomesEmOrdemAlfabetica = (alunos) => alunos.map((aluno) => aluno.nome).sort((a, b) => a.localeCompare(b, 'pt-BR'));

const quantidadePorCurso = (alunos) => {
  const quantidades = { JavaScript: 0, Python: 0, Java: 0 };
  alunos.forEach((aluno) => { quantidades[aluno.curso] += 1; });
  return quantidades;
};

if (typeof module !== 'undefined' && module.exports) module.exports = { listarAprovados, calcularMedia, mediaNotas, mediaIdades, nomesEmOrdemAlfabetica, quantidadePorCurso };
