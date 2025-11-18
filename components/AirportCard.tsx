'use client'

import Link from 'next/link'
import { Airport } from '@/lib/types/airport'

interface AirportCardProps {
    airport: Airport
}

export default function AirportCard({ airport }: AirportCardProps) {
    return (
        <Link
            href={`/airport/${airport.iata_code}`}
            className="group relative block"
        >
            <div className="relative h-40 rounded-2xl overflow-hidden bg-slate-800/60 backdrop-blur-sm border border-cyan-500/20 transition-all duration-300 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/20 hover:scale-[1.02]">
                {/* Fondo avión semitransparente */}
                <div className="absolute inset-0 bg-[url('/plane-card.png')] bg-cover bg-center opacity-25 mix-blend-screen" aria-hidden="true" />

                {/* Content */}
                <div className="relative h-full flex flex-col justify-between p-5">
                    {/* Header */}
                    <div className="flex justify-between items-start gap-3">
                        <div className="flex-1 min-w-0">
                            <h3 className="text-white font-semibold text-sm mb-1 line-clamp-1">
                                {airport.airport_name || 'Aeropuerto'}
                            </h3>
                            <p className="text-slate-300 text-xs font-medium">
                                {airport.city && airport.country_name 
                                    ? `${airport.city}, ${airport.country_name}`
                                    : airport.country_name || 'Ubicación no disponible'}
                            </p>
                        </div>

                        {/* Plane icon */}
                        <div className="shrink-0 w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center group-hover:bg-cyan-500/30 transition-colors">
                            <svg
                                className="w-5 h-5 text-cyan-400"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                            </svg>
                        </div>
                    </div>

                    {/* Footer - IATA Code */}
                    <div>
                        <p className="text-4xl font-gotham-black font-black bg-linear-to-r from-[#006AFF] to-[#00F9FF] bg-clip-text text-transparent tracking-tight">
                            {airport.iata_code}
                        </p>
                    </div>
                </div>
            </div>
        </Link>
    )
}
