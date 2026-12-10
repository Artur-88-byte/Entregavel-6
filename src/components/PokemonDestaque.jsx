import { useEffect, useState } from 'react'
import { buscarPokemonDestaque } from '../services/pokemonApi'
import PokemonCard from './PokemonCard'
import Loading from './Loading'

// Parte 1: useEffect executa a busca inicial quando o componente é montado.
export default function PokemonDestaque() {
  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregarDestaque() {
      try {
        setLoading(true)
        setErro('')
        const dados = await buscarPokemonDestaque()
        setPokemon(dados)
      } catch (error) {
        setErro(error.message || 'Erro ao carregar o Pokémon em destaque.')
      } finally {
        setLoading(false)
      }
    }

    carregarDestaque()
  }, [])

  if (loading) return <Loading texto="Carregando Pokémon em destaque..." />
  if (erro) return <p role="alert" className="rounded-2xl bg-rose-50 p-5 text-sm font-semibold text-rose-700">{erro}</p>
  if (!pokemon) return null

  return <PokemonCard pokemon={pokemon} />
}