import Image from 'next/image'
import SearchBar from './SearchBar'

export default function Hero() {
    return (
        <section className="relative h-screen flex items-center justify-center px-4">
            {/* Background image with overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/background.png"
                    alt="Airport background"
                    fill
                    priority
                    className="object-cover opacity-60"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-linear-to-br from-slate-900/80 via-slate-800/85 to-slate-900/80" />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-[960px] text-center flex flex-col items-center gap-8 -translate-y-8 md:-translate-y-12 xl:-translate-y-16">
                {/* Title */}
                <h1 className="mx-auto max-w-[955px] text-[clamp(3rem,6vw,5.556rem)] font-gotham-black leading-none">
                    <span className="bg-linear-to-r from-[#006AFF] to-[#00F9FF] bg-clip-text text-transparent">
                        SkyConnect Explorer
                    </span>
                </h1>

                {/* SearchBar */}
                <div className="w-full flex justify-center">
                    <SearchBar />
                </div>
            </div>
        </section>
    )
}   