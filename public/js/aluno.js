// Exercício 2 — classe, atributos, construtor e métodos.
class Aluno {
  constructor(nome, idade, curso, notaFinal) {
    this.nome = nome;
    this.idade = idade;
    this.curso = curso;
    this.notaFinal = notaFinal;
  }

  isAprovado() {
    return this.notaFinal >= 7;
  }

  toString() {
    return `${this.nome} | ${this.idade} anos | ${this.curso} | Nota: ${this.notaFinal} | ${this.isAprovado() ? 'Aprovado' : 'Reprovado'}`;
  }
}

const CURSOS = Object.freeze(['JavaScript', 'Python', 'Java']);

// Validação compartilhada pelo formulário e pelos testes.
const validarAluno = ({ nome, idade, curso, notaFinal }) => {
  const erros = {};
  if (typeof nome !== 'string' || !nome.trim() || nome.trim().length > 120) erros.nome = 'Informe um nome de até 120 caracteres.';
  if (!Number.isInteger(idade) || idade < 1 || idade > 120) erros.idade = 'Informe uma idade inteira de 1 a 120.';
  if (!CURSOS.includes(curso)) erros.curso = 'Selecione um dos cursos disponíveis.';
  if (!Number.isFinite(notaFinal) || notaFinal < 0 || notaFinal > 10) erros.notaFinal = 'Informe uma nota de 0 a 10.';
  return erros;
};

// Exercícios 1 e 3 — operações CRUD com arrow functions e instâncias de Aluno.
const cadastrarAluno = (alunos, dados) => {
  if (Object.keys(validarAluno(dados)).length) throw new Error('Dados inválidos.');
  const aluno = new Aluno(dados.nome.trim(), dados.idade, dados.curso, dados.notaFinal);
  alunos.push(aluno);
  return aluno;
};

const editarAluno = (alunos, aluno, dados) => {
  if (!alunos.includes(aluno)) throw new Error('Aluno não encontrado.');
  if (Object.keys(validarAluno(dados)).length) throw new Error('Dados inválidos.');
  Object.assign(aluno, { nome: dados.nome.trim(), idade: dados.idade, curso: dados.curso, notaFinal: dados.notaFinal });
  return aluno;
};

const excluirAluno = (alunos, aluno) => {
  const indice = alunos.indexOf(aluno);
  if (indice === -1) return false;
  alunos.splice(indice, 1);
  return true;
};

// Permite testar a mesma lógica com Node.js, sem interferir no navegador.
if (typeof module !== 'undefined' && module.exports) module.exports = { Aluno, CURSOS, validarAluno, cadastrarAluno, editarAluno, excluirAluno };
