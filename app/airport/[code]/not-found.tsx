export default function NotFound() {
    return (
        <div className="min-h-screen bg-linear-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center px-4">
            <div className="text-center">
                <h1 className="text-6xl font-gotham-black mb-4">
                    <span className="bg-linear-to-r from-[#006AFF] to-[#00F9FF] bg-clip-text text-transparent">
                        404
                    </span>
                </h1>
                <p className="text-white text-xl mb-8">Aeropuerto no encontrado</p>
                <a
                    href="/"
                    className="inline-block px-6 py-3 rounded-full bg-linear-to-r from-[#006AFF] to-[#00F9FF] text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                >
                    Volver al inicio
                </a>
            </div>
        </div>
    )
}
