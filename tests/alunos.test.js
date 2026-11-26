const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Aluno, validarAluno, cadastrarAluno, editarAluno, excluirAluno } = require('../public/js/aluno.js');
const { listarAprovados, mediaNotas, mediaIdades, nomesEmOrdemAlfabetica, quantidadePorCurso } = require('../public/js/relatorios.js');

const dados = (nome = 'Ana', idade = 20, curso = 'JavaScript', notaFinal = 7) => ({ nome, idade, curso, notaFinal });

test('classe inicializa os quatro atributos, formata os dados e inclui o limite de aprovação', () => {
  const aluno = new Aluno('Ana', 20, 'JavaScript', 7);
  assert.deepEqual({ ...aluno }, dados());
  assert.equal(aluno.isAprovado(), true);
  assert.equal(new Aluno('Bruno', 22, 'Java', 6.99).isAprovado(), false);
  assert.equal(aluno.toString(), 'Ana | 20 anos | JavaScript | Nota: 7 | Aprovado');
});

test('cadastro adiciona uma instância e normaliza o nome', () => {
  const alunos = [];
  const aluno = cadastrarAluno(alunos, dados(' Ana '));
  assert.ok(aluno instanceof Aluno);
  assert.equal(aluno.nome, 'Ana');
  assert.deepEqual(alunos, [aluno]);
});

test('edição atualiza a instância certa mesmo com homônimos e não cria duplicata', () => {
  const alunos = [];
  const primeiro = cadastrarAluno(alunos, dados());
  const segundo = cadastrarAluno(alunos, dados());
  editarAluno(alunos, segundo, dados('Ana Maria', 21, 'Python', 5));
  assert.equal(alunos.length, 2);
  assert.equal(primeiro.nome, 'Ana');
  assert.equal(segundo.nome, 'Ana Maria');
  assert.equal(segundo.isAprovado(), false);
  assert.throws(() => editarAluno(alunos, new Aluno('Outro', 20, 'Java', 7), dados()), /não encontrado/);
});

test('exclusão remove apenas a instância escolhida', () => {
  const alunos = [];
  const primeiro = cadastrarAluno(alunos, dados());
  const segundo = cadastrarAluno(alunos, dados());
  assert.equal(excluirAluno(alunos, segundo), true);
  assert.deepEqual(alunos, [primeiro]);
  assert.equal(excluirAluno(alunos, segundo), false);
});

test('dados obrigatórios, curso inválido, idades e notas fora do intervalo são rejeitados', () => {
  const entradas = [dados(' '), dados('a'.repeat(121)), dados('Ana', 0), dados('Ana', 19.5), dados('Ana', 121), dados('Ana', NaN), dados('Ana', 20, 'Ruby'), dados('Ana', 20, 'JavaScript', NaN), dados('Ana', 20, 'JavaScript', -0.1), dados('Ana', 20, 'JavaScript', 10.1)];
  const alunos = [];
  entradas.forEach((entrada) => {
    assert.ok(Object.keys(validarAluno(entrada)).length);
    assert.throws(() => cadastrarAluno(alunos, entrada), /Dados inválidos/);
  });
  assert.equal(alunos.length, 0);
  assert.deepEqual(validarAluno(dados('Ana', 1, 'Java', 0)), {});
  assert.deepEqual(validarAluno(dados('Ana', 120, 'Python', 10)), {});
});

test('edição inválida não altera o registro existente', () => {
  const alunos = [];
  const aluno = cadastrarAluno(alunos, dados());
  assert.throws(() => editarAluno(alunos, aluno, dados('Ana', 0)), /Dados inválidos/);
  assert.deepEqual({ ...aluno }, dados());
});

test('relatórios vazios retornam listas vazias, médias ausentes e três cursos com zero', () => {
  assert.deepEqual(listarAprovados([]), []);
  assert.equal(mediaNotas([]), null);
  assert.equal(mediaIdades([]), null);
  assert.deepEqual(nomesEmOrdemAlfabetica([]), []);
  assert.deepEqual(quantidadePorCurso([]), { JavaScript: 0, Python: 0, Java: 0 });
});

test('relatórios calculam médias, aprovados, distribuição e ordenação sem mutar o array', () => {
  const alunos = [new Aluno('Zeca', 30, 'Java', 5), new Aluno('Álvaro', 20, 'Python', 9), new Aluno('Beatriz', 25, 'Python', 7)];
  assert.deepEqual(listarAprovados(alunos).map((aluno) => aluno.nome), ['Álvaro', 'Beatriz']);
  assert.equal(mediaNotas(alunos), 7);
  assert.equal(mediaIdades(alunos), 25);
  assert.deepEqual(nomesEmOrdemAlfabetica(alunos), ['Álvaro', 'Beatriz', 'Zeca']);
  assert.deepEqual(alunos.map((aluno) => aluno.nome), ['Zeca', 'Álvaro', 'Beatriz']);
  assert.deepEqual(quantidadePorCurso(alunos), { JavaScript: 0, Python: 2, Java: 1 });
});

test('relatórios refletem cadastro, edição e exclusão imediatamente', () => {
  const alunos = [];
  const aluno = cadastrarAluno(alunos, dados());
  assert.equal(listarAprovados(alunos).length, 1);
  editarAluno(alunos, aluno, dados('Ana', 24, 'Java', 4));
  assert.equal(listarAprovados(alunos).length, 0);
  assert.equal(mediaNotas(alunos), 4);
  assert.equal(mediaIdades(alunos), 24);
  assert.equal(quantidadePorCurso(alunos).Java, 1);
  excluirAluno(alunos, aluno);
  assert.equal(mediaNotas(alunos), null);
});
