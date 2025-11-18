'use client'

interface PaginationProps {
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
    const getPageNumbers = () => {
        const pages: (number | string)[] = []
        const showPages = 3 // Show 3 page numbers

        if (totalPages <= showPages + 2) {
            // Show all pages if total is small
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i)
            }
        } else {
            // Always show first page
            pages.push(1)
            // Show current page and neighbors
            const start = Math.max(2, currentPage - 1)
            const end = Math.min(totalPages - 1, currentPage + 1)

            for (let i = start; i <= end; i++) {
                pages.push(i)
            }

            // Always show last page
            pages.push(totalPages)
        }

        return pages
    }

    return (
        <nav className="flex items-center justify-center gap-2 mt-8 select-none" aria-label="Paginación">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="h-8 px-4 rounded-md text-sm font-medium bg-[#0f1d33] text-white/90 border border-[#006AFF]/40 hover:bg-[#122544] hover:border-[#00F9FF]/50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                aria-label="Página anterior"
            >
                Anterior
            </button>
            {getPageNumbers().map((page, index) => (
                <button
                    key={index}
                    onClick={() => typeof page === 'number' && onPageChange(page)}
                    disabled={typeof page === 'string'}
                    aria-current={page === currentPage ? 'page' : undefined}
                    className={`h-8 w-8 rounded-md text-sm font-semibold transition-all border ${page === currentPage
                        ? 'bg-linear-to-r from-[#006AFF] to-[#00F9FF] text-white border-[#00F9FF]/60 shadow-md shadow-cyan-500/20'
                        : typeof page === 'number'
                            ? 'bg-[#0f1d33] text-white/80 border-[#006AFF]/40 hover:bg-[#122544] hover:text-white'
                            : 'bg-transparent text-slate-500 border-transparent cursor-default'
                        }`}
                >
                    {page}
                </button>
            ))}
            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="h-8 px-4 rounded-md text-sm font-medium bg-[#0f1d33] text-white/90 border border-[#006AFF]/40 hover:bg-[#122544] hover:border-[#00F9FF]/50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                aria-label="Página siguiente"
            >
                Siguiente
            </button>
        </nav>
    )
}
