// Exercício 1 — array em memória (sem banco de dados e sem localStorage).
const alunos = [];
let alunoEmEdicao = null;
let alunoParaExcluir = null;
let botaoExcluir = null;

const $ = (id) => document.getElementById(id);
const form = $('student-form');
const campos = ['nome', 'idade', 'curso', 'notaFinal'];
const modal = new bootstrap.Modal($('delete-modal'));
const numero = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 2 });
const formato = (valor) => valor === null ? '—' : numero.format(valor);
const formatoNota = (valor) => new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 20 }).format(valor);
const normalizar = (texto) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');

const criar = (tag, classe, texto) => {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
};

const mensagem = (texto) => {
  $('feedback').textContent = texto;
  $('feedback').hidden = false;
  console.log(texto); // Exercício 3: mensagens ao salvar, editar e excluir.
};

const limparValidacao = () => campos.forEach((campo) => {
  $(campo).classList.remove('is-invalid');
  $(campo).removeAttribute('aria-invalid');
  $(campo).removeAttribute('aria-describedby');
});

const resetarFormulario = () => {
  alunoEmEdicao = null;
  form.reset();
  limparValidacao();
  $('form-title').textContent = 'Novo aluno';
  $('form-description').textContent = 'Preencha os dados para fazer um cadastro.';
  $('submit-label').textContent = 'Cadastrar aluno';
  $('submit-button').querySelector('svg').hidden = false;
  $('cancel-button').hidden = true;
};

const iniciarEdicao = (aluno) => {
  alunoEmEdicao = aluno;
  limparValidacao();
  campos.forEach((campo) => { $(campo).value = aluno[campo]; });
  $('form-title').textContent = 'Editar aluno';
  $('form-description').textContent = 'Altere os dados e salve as mudanças.';
  $('submit-label').textContent = 'Salvar alterações';
  $('submit-button').querySelector('svg').hidden = true;
  $('cancel-button').hidden = false;
  $('nome').focus();
};

const solicitarExclusao = (aluno, botao) => {
  alunoParaExcluir = aluno;
  botaoExcluir = botao;
  $('delete-description').textContent = `O registro de ${aluno.nome} será removido da lista. Esta ação não pode ser desfeita.`;
  modal.show();
};

const limparFiltros = () => {
  $('search').value = '';
  $('filter-course').value = '';
  $('filter-status').value = '';
};

const filtrarAlunos = () => {
  const busca = normalizar($('search').value.trim());
  const curso = $('filter-course').value;
  const situacao = $('filter-status').value;
  return alunos.filter((aluno) => normalizar(aluno.nome).includes(busca)
    && (!curso || aluno.curso === curso)
    && (!situacao || aluno.isAprovado() === (situacao === 'approved')));
};

const criarBotaoAcao = (texto, classe, aluno, acao) => {
  const botao = criar('button', `action-button ${classe}`, texto);
  botao.type = 'button';
  botao.setAttribute('aria-label', `${texto} ${aluno.nome}`);
  // Função anônima no evento de clique (Exercício 3).
  botao.addEventListener('click', function () { acao(aluno, botao); });
  return botao;
};

const renderizarTabela = () => {
  const visiveis = filtrarAlunos();
  const linhas = $('student-rows');
  linhas.replaceChildren();
  visiveis.forEach((aluno) => {
    const linha = criar('tr');
    const nome = criar('td');
    const identidade = criar('div', 'student-name');
    const iniciais = aluno.nome.split(/\s+/).filter(Boolean).slice(0, 2).map((parte) => parte[0].toLocaleUpperCase('pt-BR')).join('');
    const avatar = criar('span', 'avatar', iniciais);
    avatar.setAttribute('aria-hidden', 'true');
    identidade.append(avatar, criar('span', '', aluno.nome));
    nome.append(identidade);
    const situacao = criar('td');
    const aprovado = aluno.isAprovado();
    situacao.append(criar('span', `status-badge ${aprovado ? 'approved' : 'failed'}`, aprovado ? 'Aprovado' : 'Reprovado'));
    const acoes = criar('td');
    const botoes = criar('div', 'row-actions');
    botoes.append(criarBotaoAcao('Editar', '', aluno, iniciarEdicao), criarBotaoAcao('Excluir', 'danger', aluno, solicitarExclusao));
    acoes.append(botoes);
    linha.append(nome, criar('td', '', String(aluno.idade)), criar('td', '', aluno.curso), criar('td', '', formatoNota(aluno.notaFinal)), situacao, acoes);
    linhas.append(linha);
  });

  $('list-count').textContent = alunos.length;
  $('table-empty').hidden = visiveis.length > 0;
  const semRegistros = alunos.length === 0;
  $('empty-title').textContent = semRegistros ? 'Nenhum aluno cadastrado' : 'Nenhum resultado encontrado';
  $('empty-text').textContent = semRegistros ? 'Use o formulário para adicionar seu primeiro aluno.' : 'Altere a busca ou limpe os filtros para ver outros alunos.';
  $('clear-filters').hidden = semRegistros || visiveis.length > 0;
  $('table-footer').textContent = `${visiveis.length} de ${alunos.length} ${alunos.length === 1 ? 'aluno' : 'alunos'}`;
};

const preencherLista = (elemento, itens, vazio, criarItem) => {
  elemento.replaceChildren();
  if (!itens.length) elemento.append(criar('li', 'report-empty', vazio));
  else itens.forEach((item) => elemento.append(criarItem(item)));
};

const atualizarRelatorios = () => {
  const aprovados = listarAprovados(alunos);
  const total = alunos.length;
  $('total-alunos').textContent = total;
  $('total-aprovados').textContent = aprovados.length;
  $('taxa-aprovacao').textContent = total ? `${new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 }).format(aprovados.length / total)} de aprovação` : 'Sem registros';
  $('media-notas').textContent = formato(mediaNotas(alunos));
  $('media-idades').textContent = formato(mediaIdades(alunos));
  $('approved-count').textContent = aprovados.length;

  const distribuicao = $('course-distribution');
  distribuicao.replaceChildren();
  const quantidades = quantidadePorCurso(alunos);
  Object.entries(quantidades).forEach(([curso, qtd]) => {
    const percentual = total ? qtd / total * 100 : 0;
    const item = criar('div');
    const label = criar('div', 'distribution-label');
    label.append(criar('span', '', curso), criar('small', '', `${qtd} ${qtd === 1 ? 'aluno' : 'alunos'}`));
    const progresso = criar('div', 'progress');
    const barra = criar('div', 'progress-bar');
    progresso.setAttribute('role', 'progressbar');
    progresso.setAttribute('aria-label', `${curso}: ${qtd} alunos`);
    progresso.setAttribute('aria-valuemin', '0');
    progresso.setAttribute('aria-valuemax', '100');
    progresso.setAttribute('aria-valuenow', String(Math.round(percentual)));
    barra.style.width = `${percentual}%`;
    progresso.append(barra);
    item.append(label, progresso);
    distribuicao.append(item);
  });
  preencherLista($('approved-list'), aprovados, 'Nenhum aluno aprovado ainda.', (aluno) => {
    const item = criar('li');
    item.append(criar('strong', '', aluno.nome), criar('small', '', `${aluno.curso} · ${formatoNota(aluno.notaFinal)}`));
    return item;
  });
  preencherLista($('alphabetical-list'), nomesEmOrdemAlfabetica(alunos), 'Cadastre alunos para consultar a lista.', (nome) => criar('li', '', nome));
};

const atualizarInterface = () => {
  renderizarTabela();
  atualizarRelatorios();
  $('demo-button').disabled = alunos.length > 0 || alunoEmEdicao !== null;
};

// Exercício 3 — eventos do formulário e controles com addEventListener.
form.addEventListener('submit', function (evento) {
  evento.preventDefault();
  limparValidacao();
  const dados = { nome: $('nome').value, idade: $('idade').valueAsNumber, curso: $('curso').value, notaFinal: $('notaFinal').valueAsNumber };
  const erros = validarAluno(dados);
  if (Object.keys(erros).length) {
    Object.entries(erros).forEach(([campo, erro]) => {
      $(campo).classList.add('is-invalid');
      $(campo).setAttribute('aria-invalid', 'true');
      $(campo).setAttribute('aria-describedby', `erro-${campo}`);
      $(`erro-${campo}`).textContent = erro;
    });
    $(Object.keys(erros)[0]).focus();
    return;
  }
  const editando = alunoEmEdicao !== null;
  const aluno = editando ? editarAluno(alunos, alunoEmEdicao, dados) : cadastrarAluno(alunos, dados);
  mensagem(`${aluno.nome} ${editando ? 'atualizado' : 'cadastrado'} com sucesso!`);
  console.log(aluno.toString());
  resetarFormulario();
  limparFiltros();
  atualizarInterface();
  $('nome').focus();
});

campos.forEach((campo) => $(campo).addEventListener('input', function () {
  this.classList.remove('is-invalid');
  this.removeAttribute('aria-invalid');
  this.removeAttribute('aria-describedby');
}));

$('cancel-button').addEventListener('click', function () {
  resetarFormulario();
  $('nome').focus();
});

$('confirm-delete').addEventListener('click', function () {
  if (!alunoParaExcluir) return;
  const aluno = alunoParaExcluir;
  if (excluirAluno(alunos, aluno)) {
    if (alunoEmEdicao === aluno) resetarFormulario();
    mensagem(`${aluno.nome} excluído com sucesso!`);
    atualizarInterface();
  }
  modal.hide();
});

$('delete-modal').addEventListener('hidden.bs.modal', function () {
  if (botaoExcluir?.isConnected) botaoExcluir.focus();
  else $('search').focus();
  alunoParaExcluir = null;
  botaoExcluir = null;
});

$('search').addEventListener('input', renderizarTabela);
$('filter-course').addEventListener('change', renderizarTabela);
$('filter-status').addEventListener('change', renderizarTabela);
$('clear-filters').addEventListener('click', function () {
  limparFiltros();
  renderizarTabela();
  $('search').focus();
});

$('demo-button').addEventListener('click', function () {
  if (alunos.length) return;
  const exemplos = [
    ['Ana Ribeiro', 21, 'JavaScript', 9.2], ['Bruno Costa', 24, 'Python', 6.5],
    ['Camila Martins', 19, 'JavaScript', 8.7], ['Daniel Alves', 28, 'Java', 7],
    ['Elisa Ferreira', 22, 'Python', 9.5], ['Felipe Rocha', 23, 'Java', 5.8],
  ];
  exemplos.forEach(([nome, idade, curso, notaFinal]) => cadastrarAluno(alunos, { nome, idade, curso, notaFinal }));
  limparFiltros();
  mensagem('6 alunos fictícios carregados para demonstração.');
  atualizarInterface();
});

atualizarInterface();
