'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AirportFull } from '@/lib/types/airport'
import dynamic from 'next/dynamic'

const AirportMap = dynamic(() => import('@/components/AirportMap'), {
    ssr: false,
    loading: () => (
        <div className="w-full h-[400px] bg-slate-800/50 rounded-2xl flex items-center justify-center">
            <p className="text-slate-400">Cargando mapa...</p>
        </div>
    )
})

interface AirportDetailClientProps {
    airport: AirportFull
}

type Tab = 'general' | 'ubicacion' | 'zona-horaria' | 'estadisticas'

export default function AirportDetailClient({ airport }: AirportDetailClientProps) {
    const [activeTab, setActiveTab] = useState<Tab>('general')

    const tabs: { id: Tab; label: string }[] = [
        { id: 'general', label: 'General' },
        { id: 'ubicacion', label: 'Ubicación' },
        { id: 'zona-horaria', label: 'Zona Horaria' },
        { id: 'estadisticas', label: 'Estadísticas' }
    ]

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-900 via-blue-900 to-slate-900 px-4 py-8">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-4 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Volver
                    </Link>

                    <h1 className="text-5xl font-gotham-black mb-2">
                        <span className="bg-linear-to-r from-[#006AFF] to-[#00F9FF] bg-clip-text text-transparent">
                            {airport.name}
                        </span>
                    </h1>
                </div>

                {/* Tabs */}
                <div className="bg-slate-800/50 rounded-2xl p-2 mb-8 backdrop-blur-sm overflow-x-auto">
                    <div className="flex gap-2 min-w-min md:min-w-0">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-3 sm:px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm md:text-base flex-1 sm:flex-none transition-all ${activeTab === tab.id
                                        ? 'bg-cyan-500/20 text-white'
                                        : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                                    }`}
                                aria-selected={activeTab === tab.id}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                                {/* Secciones dinámicas */}
                                {activeTab === 'general' && (
                                    <SectionCard title="Información General" icon="/Info Circle.svg">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <InfoItem label="Código IATA" value={airport.iata || 'N/A'} />
                                            <InfoItem label="Código ICAO" value={airport.icao || 'N/A'} />
                                            <InfoItem label="País" value={airport.country || 'N/A'} />
                                            <InfoItem label="Ciudad" value={airport.city || 'N/A'} />
                                            <InfoItem label="Teléfono" value={airport.phone || 'No disponible'} />
                                            {airport.altitude !== null && <InfoItem label="Altitud" value={`${airport.altitude} m`} />}
                                        </div>
                                        {airport.extraFromAviationstack && Object.keys(airport.extraFromAviationstack).length > 0 && (
                                            <div className="mt-8 pt-8 border-t border-cyan-500/20">
                                                <h3 className="text-cyan-400 text-lg font-semibold mb-4">Información Adicional</h3>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    {Object.entries(airport.extraFromAviationstack).map(([key, value]) => (
                                                        <InfoItem
                                                            key={key}
                                                            label={key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                                            value={String(value)}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </SectionCard>
                                )}

                                {activeTab === 'ubicacion' && (
                                    <SectionCard title="Ubicación" icon="/Map Point.svg">
                                        {(airport.latitude !== null && airport.longitude !== null && airport.latitude !== 0 && airport.longitude !== 0) ? (
                                            <div className="mb-6">
                                                <AirportMap latitude={airport.latitude} longitude={airport.longitude} name={airport.name} />
                                            </div>
                                        ) : (
                                            <div className="w-full h-[200px] bg-slate-800/40 rounded-2xl border border-cyan-500/20 flex items-center justify-center mb-6">
                                                <p className="text-slate-400">Coordenadas no disponibles</p>
                                            </div>
                                        )}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <InfoItem label="Latitud" value={airport.latitude !== null ? airport.latitude.toFixed(6) : 'N/A'} />
                                            <InfoItem label="Longitud" value={airport.longitude !== null ? airport.longitude.toFixed(6) : 'N/A'} />
                                        </div>
                                    </SectionCard>
                                )}

                                {activeTab === 'zona-horaria' && (
                                    <div className="space-y-8">
                                        <SectionCard title="Zona Horaria" icon="/Global.svg">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <InfoItem label="Zona Horaria" value={airport.timezone || 'No disponible'} />
                                                <InfoItem label="GMT" value={airport.gmt || 'No disponible'} />
                                            </div>
                                        </SectionCard>
                                        <SectionCard title="Hora Local" icon="/Clock Circle.svg">
                                            <LocalTime timezone={airport.timezone} />
                                        </SectionCard>
                                    </div>
                                )}

                                {activeTab === 'estadisticas' && (
                                    <SectionCard title="Estadísticas" icon="/Info Circle.svg">
                                        {airport.extraFromAviationstack && Object.keys(airport.extraFromAviationstack).length > 0 ? (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                {Object.entries(airport.extraFromAviationstack)
                                                    .filter(([key]) => !['airport_name', 'iata_code', 'icao_code', 'city', 'country'].includes(key))
                                                    .map(([key, value]) => (
                                                        <InfoItem
                                                            key={key}
                                                            label={key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                                            value={String(value)}
                                                        />
                                                    ))}
                                            </div>
                                        ) : (
                                            <p className="text-slate-400 text-center py-12">No hay estadísticas adicionales disponibles</p>
                                        )}
                                    </SectionCard>
                                )}
            </div>
        </div>
    )
}

function InfoItem({ label, value }: { label: string; value: string | number }) {
    return (
        <div>
            <p className="text-cyan-400 text-sm font-semibold mb-1">{label}:</p>
            <p className="text-white text-lg">{value}</p>
        </div>
    )
}

function SectionCard({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
    return (
        <div className="relative bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-cyan-500/20 overflow-hidden p-8 mb-0">
            <div className="absolute inset-0 bg-[url('/plane-card.png')] bg-cover bg-center opacity-10" aria-hidden="true" />
            <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                    <Image src={icon} alt="Icono sección" width={24} height={24} className="w-6 h-6" />
                    <h2 className="font-gotham-black text-lg bg-linear-to-r from-[#006AFF] to-[#00F9FF] bg-clip-text text-transparent">{title}</h2>
                </div>
                {children}
            </div>
        </div>
    )
}

function LocalTime({ timezone }: { timezone: string | null }) {
    if (!timezone) return <p className="text-slate-400">Zona horaria no disponible</p>
    try {
        const formatter = new Intl.DateTimeFormat('es-ES', {
            timeZone: timezone,
            dateStyle: 'short',
            timeStyle: 'medium'
        })
        return <p className="text-white text-lg">{formatter.format(new Date())}</p>
    } catch {
        return <p className="text-slate-400">No se pudo calcular la hora local</p>
    }
}
