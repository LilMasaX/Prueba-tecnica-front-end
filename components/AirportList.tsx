'use client'

import { useEffect } from 'react'
import { useAirportStore } from '@/lib/store/useAirportStore'
import AirportCard from './AirportCard'
import Pagination from './Pagination'

export default function AirportList() {
    const { airports, currentPage, totalPages, isLoading, error, fetchAirports, setPage } = useAirportStore()

    useEffect(() => {
        fetchAirports()
    }, [fetchAirports])

    if (isLoading && airports.length === 0) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <div className="animate-spin w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-slate-400">Cargando aeropuertos...</p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <p className="text-red-400 mb-2">Error al cargar aeropuertos</p>
                    <p className="text-slate-500 text-sm">{error}</p>
                </div>
            </div>
        )
    }

    if (airports.length === 0) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <p className="text-slate-400">No se encontraron aeropuertos</p>
            </div>
        )
    }

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-12">
            {/* Grid de cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {airports.map((airport) => (
                    <AirportCard key={airport.id} airport={airport} />
                ))}
            </div>

            {/* Paginación */}
            {totalPages > 1 && (
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setPage}
                />
            )}
        </div>
    )
}
