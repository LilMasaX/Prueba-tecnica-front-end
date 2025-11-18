export default function AirportDetailLoading() {
    return (
        <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 px-4 py-8">
            <div className="max-w-5xl mx-auto">
                {/* Header skeleton */}
                <div className="mb-8">
                    <div className="h-6 w-20 bg-slate-700/50 rounded mb-4 animate-pulse" />
                    <div className="h-14 w-3/4 bg-slate-700/50 rounded animate-pulse" />
                </div>

                {/* Tabs skeleton */}
                <div className="bg-slate-800/50 rounded-2xl p-2 mb-8 backdrop-blur-sm">
                    <div className="flex gap-2">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex-1 h-12 bg-slate-700/30 rounded-xl animate-pulse" />
                        ))}
                    </div>
                </div>

                {/* Content card skeleton */}
                <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-cyan-500/20 overflow-hidden">
                    <div className="p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="space-y-2">
                                    <div className="h-4 w-24 bg-slate-700/50 rounded animate-pulse" />
                                    <div className="h-6 w-40 bg-slate-700/30 rounded animate-pulse" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Loading indicator */}
                <div className="flex items-center justify-center mt-8 gap-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    <span className="text-cyan-400 text-sm ml-2">Cargando información del aeropuerto...</span>
                </div>
            </div>
        </div>
    )
}
