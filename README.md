# Desafio 02 - GitHub Wiki

Projeto criado como parte da trilha de React (DIO). É uma aplicação que busca repositórios públicos no GitHub pela API do GitHub e os lista na tela, com opção de adicionar e remover repositórios.

- Fonte do desafio: [trilha-react-desafio-2](https://github.com/digitalinnovationone/trilha-react-desafio-2)
- Trilha: [web.dio.me/track/96301410-2dd7-4bb7-b992-85cb0bf5f1a2](https://web.dio.me/track/96301410-2dd7-4bb7-b992-85cb0bf5f1a2)

## Como rodar

No diretório do projeto, execute:

```bash
npm install
npm start
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

Para gerar a versão de produção:

```bash
npm run build
```

## Como o projeto foi feito

- **Criado com Create React App**, utilizando `react-scripts` para rodar o servidor de desenvolvimento, build e testes.
- **Componentes separados por pasta** dentro de `src/components`:
  - `Button` — botão de busca.
  - `Input` — campo de texto para digitar o nome do repositório.
  - `ItemRepo` — card que exibe o repositório adicionado, com link para visualizar e botão de remover.
- **Página principal** em `src/pages/App.js`, que gerencia o estado com hooks (`useState`):
  - `currentRepo` — valor digitado no input.
  - `repos` — lista de repositórios adicionados.
- **Consumo da API do GitHub** em `src/services/api.js`, usando `axios` com `baseURL: https://api.github.com`.
- **Estilização com `styled-components`**, centralizada em `src/styles.js` e nos arquivos `styles.js` de cada componente.
- **Busca de repositório** via `GET /repos/{dono}/{repositorio}`. Quando o repositório existe e ainda não está na lista, ele é adicionado ao estado `repos`.
- **Remoção de repositório** via `handleRemoveRepo`, que filtra a lista removendo o item pelo `id`.

## O que foi modificado

### 1. Correção do `npm run start`

O pacote `react-scripts` estava instalado na versão `0.0.0`, que é um pacote vazio publicado no registry (sem o binário `react-scripts`), fazendo o `npm run start` falhar.

- Corrigido instalando a versão real: `npm install react-scripts@5.0.1`.

### 2. Tratamento de erro na busca (`src/pages/App.js`)

Ao buscar um repositório que não existe, a API do GitHub retorna **404** e o axios lança uma exceção que não era tratada, mostrando o erro no console em vez do alerta.

- Adicionado `try/catch` no `handleSearchRepo` para exibir o alerta "Repositório não encontrado" quando ocorre erro.
- Adicionada validação de campo vazio, exibindo o alerta "Digite um repositório".

### 3. Botão de remover funcionando (o objetivo do desafio)

O desafio era fazer o botão "Remover" funcionar. No código inicial do desafio:

- Em `src/pages/App.js`, o `handleRemoveRepo` era apenas um **stub**: fazia `console.log('Removendo registro', id)` e tinha o comentário `// utilizar filter.` esperando a implementação.
- Em `src/components/ItemRepo/index.js`, o `onClick` de remoção estava no **container inteiro** (`ItemContainer`), o que causava dois problemas:
  1. **Clicar em qualquer parte do card removia o repositório**, inclusive no link "Ver repositório".
  2. O link "Remover" tinha `href="#"`, que navegava para o topo da página e deixava o eslint reclamando de `href` inválido.

Alterações feitas:

**`src/pages/App.js`** — implementado o `handleRemoveRepo` com `filter`, removendo o repositório da lista pelo `id`:

```js
const handleRemoveRepo = (id) => {
  setRepos(prev => prev.filter(repo => repo.id !== id));
  alert('Repositório removido com sucesso');
  return
}
```

**`src/components/ItemRepo/index.js`** — ajustado o comportamento de clique:

- Removido o `onClick` do container.
- Adicionado `onClick` apenas no link "Remover" (`handleRemove`), com:
  - `e.preventDefault()` — impede a navegação do `href="#"`.
  - `e.stopPropagation()` — impede o evento de se propagar.
- Adicionado `onClick` no link "Ver repositório" (`handleOpenRepo`) com `e.stopPropagation()`, para que abrir o repositório em outra aba **não** remova o item da lista.

Com isso, o comportamento esperado ficou:

- **Remover** → remove apenas aquele repositório da lista.
- **Ver repositório** → abre o repositório no GitHub em uma nova aba, mantendo o item na lista.

## Estrutura do projeto

```
src/
├── assets/              # Imagens (logo do GitHub)
├── components/
│   ├── Button/          # Botão de busca
│   ├── Input/           # Campo de texto
│   └── ItemRepo/        # Card do repositório (ver/remover)
├── pages/
│   └── App.js           # Página principal e lógica da aplicação
├── services/
│   └── api.js           # Instância do axios (API do GitHub)
├── index.js
└── styles.js
```
