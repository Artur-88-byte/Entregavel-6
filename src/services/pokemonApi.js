const API_URL = 'https://pokeapi.co/api/v2/pokemon'

export async function buscarPokemon(nome) {
  const termo = nome.trim().toLowerCase()

  if (!termo) {
    throw new Error('Digite o nome ou número de um Pokémon.')
  }

  const resposta = await fetch(`${API_URL}/${encodeURIComponent(termo)}`)

  // fetch só rejeita automaticamente em falhas de rede. Erros HTTP
  // (como 404 e 500) precisam ser verificados com response.ok.
  if (!resposta.ok) {
    if (resposta.status === 404) {
      const erro = new Error('Pokémon não encontrado. Confira o nome ou número e tente novamente.')
      erro.status = 404
      throw erro
    }

    throw new Error('Não foi possível consultar a PokéAPI. Tente novamente.')
  }

  return resposta.json()
}

// Parte 1: função assíncrona chamada pelo useEffect no componente
// PokemonDestaque. Demonstra carregamento inicial e tratamento de falhas.
export async function buscarPokemonDestaque() {
  return buscarPokemon('pikachu')
}

export function formatarNome(nome = '') {
  return nome.charAt(0).toUpperCase() + nome.slice(1)
}

export function formatarAltura(altura) {
  return `${(altura / 10).toFixed(1).replace('.', ',')} m`
}

export function formatarPeso(peso) {
  return `${(peso / 10).toFixed(1).replace('.', ',')} kg`
}