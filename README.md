# DevTech Academy — EC01

Sistema web de gerenciamento de alunos desenvolvido para o Estudo de Caso EC01. HTML, JavaScript puro e Bootstrap 5.3.9, sem frameworks adicionais, banco de dados ou dependências externas em tempo de execução.

## Executar com Docker

Com o Docker Desktop em execução, abra um terminal na pasta do projeto:

```bash
docker compose up --build -d
```

Acesse **http://localhost:8080**. O diretório `public` é montado no container em modo somente leitura; alterações nos arquivos aparecem ao atualizar a página, sem reconstruir a imagem.

Para desligar:

```bash
docker compose down
```

Alternativamente, abra `public/index.html` diretamente no navegador. O Docker é a opção indicada para desenvolvimento conforme o enunciado.

## Como usar

1. Preencha nome, idade, curso e nota final e clique em **Cadastrar aluno**.
2. Consulte a tabela, busque por nome ou filtre por curso e situação.
3. Clique em **Editar** para alterar um registro, ou **Excluir** e confirme a ação.
4. Confira os indicadores, a quantidade por curso, a lista de aprovados e a listagem em ordem alfabética.
5. Se desejar demonstrar rapidamente o painel, clique em **Carregar dados de exemplo** quando a lista estiver vazia. Os seis registros são fictícios.

Os dados ficam em um array de instâncias de `Aluno` na memória da página, conforme o exercício. São perdidos ao recarregar ou fechar a página. As médias são exibidas como um travessão quando não há registros. Como decisão de implementação, são aceitas idades inteiras de 1 a 120 anos e notas de 0 a 10.

## Requisitos do estudo de caso

| Exercício | Requisito | Implementação |
|---|---|---|
| 1 | Formulário com nome, idade, curso e nota final | `public/index.html` |
| 1 | Cadastro, tabela, edição e exclusão em memória | `public/js/aluno.js` e `public/js/app.js` |
| 2 | Classe `Aluno`, construtor e quatro atributos | `public/js/aluno.js` |
| 2 | `isAprovado()` (nota >= 7) e `toString()` | `public/js/aluno.js` |
| 3 | `addEventListener`, funções anônimas e arrow functions | `public/js/app.js` e `public/js/aluno.js` |
| 3 | Mensagens ao salvar, editar e excluir | Avisos na interface e `console.log()` |
| 4 | Alunos aprovados, médias de notas e idades | `public/js/relatorios.js` |
| 4 | Nomes em ordem alfabética e quantidade por curso | `public/js/relatorios.js` |
| 4 | `filter`, `map`, `reduce`, `sort` e `forEach` | `public/js/relatorios.js` |
| Geral | Bootstrap | Arquivos compilados em `public/vendor/` |
| Geral | Docker para desenvolvimento | `Dockerfile`, `compose.yaml` |
| Geral | Versionamento Git e compartilhamento no GitHub | Git local; publicação pendente conforme decisão do usuário |

## Organização

```text
public/
  index.html            Estrutura e componentes Bootstrap
  css/styles.css        Estilos e responsividade
  js/aluno.js           Classe, validação e operações CRUD
  js/relatorios.js      Cálculo dos relatórios
  js/app.js             Eventos, DOM e renderização
  vendor/               Bootstrap e licença MIT
tests/alunos.test.js    Testes automatizados da lógica
Dockerfile              Imagem do servidor web
compose.yaml            Ambiente de desenvolvimento
```

## Testes

Com Node.js instalado, execute `npm test`. Não é necessário instalar dependências para os testes unitários. São verificados os limites de aprovação, cadastro, edição, exclusão, validação e os cinco relatórios, incluindo listas vazias.

## Referências

- Enunciado EC01 - Alunos, DevTech Academy, fornecido pelo professor.
- [Pasta de vídeos de apoio](https://drive.google.com/drive/folders/17brHjXNskNJ0RyQLxT4RXxFzUO0j9XRg?usp=sharing): Bootstrap (layout/menu, grid de cards/formulário), classes JavaScript e formulários integrados a JavaScript.
- [Documentação do Bootstrap 5.3](https://getbootstrap.com/docs/5.3/).

## Publicação

O código foi preparado para versionamento local. Para cumprir a etapa de compartilhamento do enunciado, publique o repositório no GitHub antes da entrega e garanta que o professor tenha acesso ao link.
