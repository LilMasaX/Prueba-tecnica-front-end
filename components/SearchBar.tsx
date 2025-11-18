'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAirportStore } from '@/lib/store/useAirportStore'
import SearchHistory from './SearchHistory'

interface SearchBarProps {
    inline?: boolean
    className?: string
}

export default function SearchBar({ inline = false, className = '' }: SearchBarProps) {
    const [searchTerm, setSearchTerm] = useState('')
    const [showHistory, setShowHistory] = useState(false)
    const router = useRouter()
    const { setSearchTerm: setStoreSearchTerm, addToHistory } = useAirportStore()

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault()
        // Si está vacío, limpiar el término para mostrar todos los aeropuertos
        const term = searchTerm.trim()
        
        setStoreSearchTerm(term)
        if (term) {
            addToHistory(term)
        }
        setShowHistory(false)
        router.push('/airports')
    }

    const handleHistorySelect = (term: string) => {
        setSearchTerm(term)
        setStoreSearchTerm(term)
        addToHistory(term)
        setShowHistory(false)
        router.push('/airports')
    }

    if (inline) {
        return (
            <div className="w-full">
                <form onSubmit={handleSearch} className={`flex flex-col sm:flex-row w-full items-stretch sm:items-center gap-3 ${className}`}>
                    <div className="relative flex-1">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onFocus={() => setShowHistory(true)}
                            onBlur={() => setTimeout(() => setShowHistory(false), 100)}
                            placeholder="Buscar aeropuertos..."
                            className="w-full h-11 pl-5 pr-12 rounded-full bg-white/95 text-slate-900 placeholder-[#0053c7] focus:outline-none focus:ring-2 focus:ring-[#00F9FF] transition-all"
                            aria-label="Buscar aeropuertos por nombre o código"
                        />
                        <svg
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0053c7]/70 pointer-events-none"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <button
                        type="submit"
                        className="h-11 px-6 rounded-full bg-linear-to-r from-[#006AFF] to-[#00F9FF] text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
                        aria-label="Buscar"
                    >
                        Buscar
                    </button>
                </form>
                {showHistory && <SearchHistory onSelect={handleHistorySelect} />}
            </div>
        )
    }

    return (
        <form onSubmit={handleSearch} className={`w-full max-w-[780px] ${className}`}>
            <div className="flex flex-col gap-3 items-center">
                <div className="relative w-full">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onFocus={() => setShowHistory(true)}
                        onBlur={() => setTimeout(() => setShowHistory(false), 100)}
                        placeholder="Buscar aeropuertos..."
                        className="w-full h-12 px-6 rounded-full bg-white/95 text-slate-900 placeholder-[#0053c7] focus:outline-none focus:ring-2 focus:ring-[#00F9FF] transition-all"
                        aria-label="Buscar aeropuertos por nombre o código"
                    />
                </div>
                <button
                    type="submit"
                    className="w-[180px] h-11 px-6 rounded-full bg-linear-to-r from-[#006AFF] to-[#00F9FF] text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Buscar"
                >
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                    </svg>
                    Buscar
                </button>
                {showHistory && <SearchHistory onSelect={handleHistorySelect} />}
            </div>
        </form>
    )
}
