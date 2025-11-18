'use client'

import { useAirportStore } from '@/lib/store/useAirportStore'

interface SearchHistoryProps {
    onSelect: (term: string) => void
}

export default function SearchHistory({ onSelect }: SearchHistoryProps) {
    const { searchHistory } = useAirportStore()

    if (searchHistory.length === 0) {
        return null
    }

    return (
        <div className="mt-3 p-3 bg-slate-800/50 rounded-lg border border-cyan-500/20 backdrop-blur-sm">
            <p className="text-xs text-slate-400 font-semibold mb-2">Búsquedas recientes</p>
            <div className="flex flex-wrap gap-2">
                {searchHistory.map((term) => (
                    <button
                        key={term}
                        onClick={() => onSelect(term)}
                        className="px-3 py-1.5 text-xs bg-cyan-500/10 text-cyan-300 rounded-full border border-cyan-500/30 hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all active:scale-95"
                        title={`Buscar: ${term}`}
                    >
                        {term.length > 15 ? `${term.slice(0, 15)}...` : term}
                    </button>
                ))}
            </div>
        </div>
    )
}
