# PokéExplorer — Buscador de Pokémon

Aplicação React que consulta a [PokéAPI](https://pokeapi.co/) para pesquisar Pokémon pelo nome ou número. A interface apresenta feedback visual durante o carregamento, em caso de falha e quando nenhum resultado é encontrado.

## Tecnologias

- React + Vite
- JavaScript (async/await, fetch)
- Tailwind CSS
- Lucide React
- [PokéAPI](https://pokeapi.co/)

## Como executar

É necessário ter Node.js instalado.

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Funcionalidades implementadas

- **Parte 1 — useEffect:** o componente `PokemonDestaque` executa uma função assíncrona quando é montado. O estado de carregamento, o resultado e possíveis erros são controlados com `useState`.
- **Parte 2 — busca:** formulário controlado por `useState`; a requisição é feita no evento `onSubmit`, usando `async/await`. A tela mostra loading, erro de conexão ou os dados recebidos em um Card estilizado com Tailwind.
- **Parte 3 — não encontrado:** respostas HTTP 404 são identificadas por `response.ok` e exibem uma mensagem amigável, com botão para limpar e reiniciar a busca.
- **Tratamento de erros:** `try/catch/finally` trata falhas de rede, respostas HTTP e garante que o loading seja encerrado.

## Reflexão

### Por que o useEffect é o local ideal para chamadas de API?

O `useEffect` é adequado quando precisamos buscar dados como consequência da montagem de um componente ou de uma mudança em alguma dependência. Assim, a requisição acontece depois que o React renderiza a interface, sem colocar efeitos colaterais diretamente no corpo do componente. Neste projeto, ele é usado para carregar automaticamente o Pokémon em destaque. Já a pesquisa feita pelo usuário acontece no `onSubmit`, porque depende de uma ação explícita.

### Como try/catch e response.ok ajudam a lidar com erros?

O `try/catch` permite executar uma operação assíncrona e capturar problemas, como falta de conexão ou uma rejeição da requisição. Porém, o `fetch` não considera respostas HTTP como 404 ou 500 uma falha automática. Por isso verificamos `response.ok`: se o valor for `false`, lançamos um erro e podemos apresentar uma mensagem adequada. O bloco `finally` encerra o estado de carregamento independentemente do resultado.

## Estrutura principal

```
src/
├── components/
│   ├── Loading.jsx
│   ├── PokemonCard.jsx
│   └── PokemonDestaque.jsx
├── services/
│   └── pokemonApi.js
├── App.jsx
├── index.css
└── main.jsx
```

## Repositório

[https://github.com/Artur-88-byte/Entregavel-6](https://github.com/Artur-88-byte/Entregavel-6)

> Projeto desenvolvido para fins educacionais. Pokémon e seus nomes são propriedades de seus respectivos titulares. Os dados são fornecidos pela PokéAPI.
