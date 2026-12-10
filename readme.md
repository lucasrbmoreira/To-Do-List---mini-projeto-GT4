# Lista de Tarefas (To-Do List)

Aplicação web simples e responsiva para gerenciamento de tarefas diárias, desenvolvida com HTML5, CSS3 (Flexbox) e JavaScript puro (Vanilla JS), integrada a uma API local simulada com `json-server`.

## Funcionalidades

- **Listagem dinâmica:** Carrega automaticamente as tarefas cadastradas na API ao abrir a página.
- **Criação de tarefas:** Modal interativo para adicionar novas tarefas com título e descrição.
- **Exclusão de tarefas:** Remoção rápida de tarefas diretamente pelo card.
- **Busca em tempo real:** Filtro instantâneo por título ou descrição conforme o usuário digita.

## Tecnologias Utilizadas

- **HTML5:** Estruturação semântica da interface e do modal.
- **CSS3:** Estilização, layout responsivo com Flexbox e transições visuais.
- **JavaScript (ES6+):** Manipulação do DOM, eventos e consumo de API REST via `fetch`.
- **JSON Server:** Simulação de API REST local para persistência dos dados.

## Como Executar o Projeto

Como a aplicação consome dados de uma API local na porta `3000`, siga os passos abaixo para rodar o projeto corretamente na sua máquina:

### 1. Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em seu computador.

### 2. Clonar o repositório
```bash
git clone [https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git](https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git)
cd NOME-DO-REPOSITORIO

3. iniciar o servidor local (JSON Server)
Na pasta raiz do projeto (onde está localizado o arquivo db.json), abra o terminal e execute:

Bash
npx json-server db.json