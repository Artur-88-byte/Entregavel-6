import { useState } from 'react'
import { Search, Sparkles, RotateCcw, AlertCircle, Github, Zap } from 'lucide-react'
import PokemonCard from './components/PokemonCard'
import PokemonDestaque from './components/PokemonDestaque'
import Loading from './components/Loading'
import { buscarPokemon } from './services/pokemonApi'

export default function App() {
  const [busca, setBusca] = useState('')
  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState('')
  const [naoEncontrado, setNaoEncontrado] = useState(false)

  // Parte 2: como a busca depende do envio do formulário, a chamada
  // acontece no evento onSubmit, e não em um useEffect.
  async function handleBuscar(event) {
    event.preventDefault()
    if (!busca.trim()) {
      setErro('Digite o nome ou número de um Pokémon para pesquisar.')
      setPokemon(null)
      setNaoEncontrado(false)
      return
    }

    setLoading(true)
    setErro('')
    setPokemon(null)
    setNaoEncontrado(false)

    try {
      const dados = await buscarPokemon(busca)
      setPokemon(dados)
    } catch (error) {
      if (error.status === 404) {
        setNaoEncontrado(true)
      } else {
        setErro(error.message || 'Ocorreu um erro inesperado. Tente novamente.')
      }
    } finally {
      setLoading(false)
    }
  }

  // Parte 3: limpa formulário, resultado e mensagens para uma nova busca.
  function limparBusca() {
    setBusca('')
    setPokemon(null)
    setErro('')
    setNaoEncontrado(false)
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-[#f5f7fb]">
      <header className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute -right-24 -top-40 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl" />
        <div className="absolute -bottom-48 left-1/3 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-5 pb-16 pt-7 sm:px-8 sm:pb-20">
          <nav className="flex items-center justify-between">
            <a href="#" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-xl">◉</span> PokéExplorer</a>
            <a href="https://github.com/Artur-88-byte/Entregavel-6" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-bold text-white/80 transition hover:bg-white/10"><Github size={15} /> GitHub</a>
          </nav>
          <div className="mx-auto mt-16 max-w-3xl text-center sm:mt-20">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-300/20 bg-indigo-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-indigo-200"><Sparkles size={14} /> Explore o universo Pokémon</div>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">Encontre seu próximo <span className="text-indigo-300">Pokémon.</span></h1>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">Pesquise por nome ou número e descubra informações, tipos e habilidades usando dados da PokéAPI.</p>
            <form onSubmit={handleBuscar} className="mx-auto mt-9 flex max-w-xl flex-col gap-3 rounded-2xl bg-white p-2 shadow-2xl shadow-black/20 sm:flex-row">
              <label htmlFor="pokemon" className="sr-only">Nome ou número do Pokémon</label>
              <div className="flex flex-1 items-center gap-3 px-3">
                <Search className="shrink-0 text-slate-400" size={20} />
                <input id="pokemon" value={busca} onChange={(event) => setBusca(event.target.value)} placeholder="Ex.: pikachu ou 25" className="w-full bg-transparent py-3 text-sm font-medium text-slate-800 outline-none placeholder:text-slate-400" />
              </div>
              <button type="submit" disabled={loading} className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"><Search size={17} /> Buscar Pokémon</button>
            </form>
            <p className="mt-3 text-xs text-slate-400">Experimente: pikachu, charizard, eevee ou 25.</p>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        {(loading || erro || naoEncontrado || pokemon) && (
          <div className="mx-auto max-w-2xl">
            {loading && <Loading texto="Buscando na PokéAPI..." />}
            {erro && !loading && (
              <div role="alert" className="flex gap-3 rounded-2xl border border-rose-100 bg-rose-50 p-5 text-rose-800">
                <AlertCircle className="mt-0.5 shrink-0" />
                <div><p className="font-bold">Não foi possível realizar a busca</p><p className="mt-1 text-sm">{erro}</p></div>
              </div>
            )}
            {naoEncontrado && !loading && (
              <div className="rounded-[2rem] border border-amber-100 bg-white px-6 py-12 text-center shadow-soft">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-3xl">🔎</div>
                <h2 className="mt-5 font-display text-2xl font-bold text-slate-900">Pokémon não encontrado</h2>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">Não encontramos “{busca}” na Pokédex. Verifique a escrita ou tente outro número.</p>
                <button onClick={limparBusca} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"><RotateCcw size={16} /> Limpar busca</button>
              </div>
            )}
            {pokemon && !loading && <div><div className="mb-5 flex items-center justify-between"><p className="text-sm font-bold text-slate-500">Resultado da pesquisa</p><button onClick={limparBusca} className="inline-flex items-center gap-2 text-xs font-bold text-indigo-600 hover:text-indigo-800"><RotateCcw size={14} /> Nova busca</button></div><PokemonCard pokemon={pokemon} /></div>}
          </div>
        )}

        {!loading && !erro && !naoEncontrado && !pokemon && (
          <div className="mx-auto max-w-2xl">
            <div className="mb-6 flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700"><Zap size={19} /></div><div><h2 className="font-display text-xl font-bold text-slate-900">Pokémon em destaque</h2><p className="text-xs text-slate-500">Uma prévia carregada automaticamente pela API.</p></div></div>
            <PokemonDestaque />
          </div>
        )}
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-5 py-7 text-center text-xs text-slate-400 sm:flex-row sm:px-8 sm:text-left">
          <p>Desenvolvido com React, Tailwind CSS e PokéAPI.</p>
          <p>Projeto acadêmico — Integração com APIs públicas.</p>
        </div>
      </footer>
    </main>
  )
}