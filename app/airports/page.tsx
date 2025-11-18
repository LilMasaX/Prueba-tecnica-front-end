'use client'

import AirportList from '@/components/AirportList'
import SearchBar from '@/components/SearchBar'
import Link from 'next/link'

export default function AirportsPage() {
    return (
        <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-sm border-b border-cyan-500/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                    <Link href="/" className="group">
                        <h1 className="text-xl md:text-2xl font-gotham-black font-black bg-linear-to-r from-[#006AFF] to-[#00F9FF] bg-clip-text text-transparent tracking-wide select-none group-hover:opacity-80 transition-opacity">
                            SkyConnect Explorer
                        </h1>
                    </Link>
                    <div className="w-full sm:flex-1">
                        <SearchBar inline className="w-full" />
                    </div>
                </div>
            </header>

            {/* Lista */}
            <main className="max-w-7xl mx-auto px-6 pb-16">
                <AirportList />
            </main>
        </div>
    )
}
