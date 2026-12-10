import { Ruler, Weight, Hash } from 'lucide-react'
import { formatarAltura, formatarNome, formatarPeso } from '../services/pokemonApi'

export default function PokemonCard({ pokemon }) {
  const imagem = pokemon.sprites?.other?.['official-artwork']?.front_default
    || pokemon.sprites?.front_default

  return (
    <article className="overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-soft">
      <div className="pokeball-pattern relative flex min-h-64 items-center justify-center bg-gradient-to-br from-indigo-600 to-violet-700 px-6 py-8">
        <span className="absolute left-6 top-5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-[.18em] text-white">Pokédex</span>
        <span className="absolute right-6 top-5 text-sm font-bold text-white/70">#{String(pokemon.id).padStart(3, '0')}</span>
        {imagem ? (
          <img src={imagem} alt={formatarNome(pokemon.name)} className="relative z-10 h-52 w-52 object-contain drop-shadow-2xl transition duration-300 hover:scale-110" />
        ) : (
          <div className="text-7xl">⚪</div>
        )}
      </div>
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl font-bold text-slate-900">{formatarNome(pokemon.name)}</h2>
          <span className="rounded-full bg-indigo-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
            {pokemon.types?.map((item) => item.type.name).join(' / ')}
          </span>
        </div>
        <p className="mt-2 text-sm text-slate-500">Informações oficiais do Pokémon selecionado.</p>
        <div className="mt-7 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-slate-400"><Ruler size={16} /><span className="text-xs font-semibold uppercase tracking-wide">Altura</span></div>
            <p className="mt-2 text-lg font-bold text-slate-800">{formatarAltura(pokemon.height)}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-slate-400"><Weight size={16} /><span className="text-xs font-semibold uppercase tracking-wide">Peso</span></div>
            <p className="mt-2 text-lg font-bold text-slate-800">{formatarPeso(pokemon.weight)}</p>
          </div>
        </div>
        <div className="mt-5">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-700"><Hash size={16} /> Habilidades</div>
          <div className="flex flex-wrap gap-2">
            {pokemon.abilities?.map(({ ability }) => (
              <span key={ability.name} className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600">{formatarNome(ability.name)}</span>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}