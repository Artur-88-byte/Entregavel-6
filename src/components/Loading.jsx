import { LoaderCircle } from 'lucide-react'

export default function Loading({ texto = 'Carregando informações...' }) {
  return (
    <div role="status" className="flex flex-col items-center justify-center gap-3 py-12 text-slate-500">
      <LoaderCircle className="h-9 w-9 animate-spin text-indigo-600" />
      <span className="text-sm font-semibold">{texto}</span>
    </div>
  )
}