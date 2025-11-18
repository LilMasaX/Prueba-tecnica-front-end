import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Airport } from '@/lib/types/airport'
import { AviationStackService } from '@/lib/services/aviationstack'

interface AirportStore {
    applyFiltersAndPaginate: (page: number) => void
    allAirports: Airport[]
    airports: Airport[]
    currentPage: number
    totalPages: number
    totalAirports: number
    searchTerm: string
    isLoading: boolean
    error: string | null
    searchHistory: string[]

    // Actions
    setSearchTerm: (term: string) => void
    fetchAirports: (page?: number) => Promise<void>
    setPage: (page: number) => void
    addToHistory: (term: string) => void
}

const ITEMS_PER_PAGE = 10
const MAX_HISTORY_ITEMS = 5

export const useAirportStore = create<AirportStore>()(
    persist(
        (set, get) => ({
            allAirports: [],
            airports: [],
            currentPage: 1,
            totalPages: 1,
            totalAirports: 0,
            searchTerm: '',
            isLoading: false,
            error: null,
            searchHistory: [],

            setSearchTerm: (term: string) => {
                set({ searchTerm: term, currentPage: 1 })
                get().applyFiltersAndPaginate(1)
            },

            fetchAirports: async () => {
                const currentPage = 1

                set({ isLoading: true, error: null })

                try {
                    const response = await AviationStackService.getAirportsFromFlights(20)
                    let derived = response.data || []

                    // Enrich missing city/country using AirportDB via internal API route (if token configured)
                    const tokenPresent = !!process.env.AIRPORTDB_TOKEN
                    if (tokenPresent) {
                        const toEnrich = derived.filter(a => !a.city || !a.country_name)
                        for (const airport of toEnrich) {
                            const code = airport.iata_code || airport.icao_code || airport.id
                            if (!code) continue
                            try {
                                const res = await fetch(`/api/airport-details/${code}?source=airportdb`)
                                if (res.ok) {
                                    const data = await res.json()
                                    airport.city = data.city || airport.city
                                    airport.country_name = (data.country && data.country.name) || airport.country_name
                                }
                            } catch (e) {
                                // Silenciar errores de enriquecimiento para no cortar flujo principal
                            }
                        }
                    }

                    set({
                        allAirports: derived,
                        isLoading: false,
                        error: null,
                    })
                    get().applyFiltersAndPaginate(currentPage)
                } catch (error) {
                    set({
                        error: error instanceof Error ? error.message : 'Failed to fetch airports',
                        isLoading: false,
                        airports: [],
                        allAirports: []
                    })
                }
            },

            setPage: (page: number) => {
                set({ currentPage: page })
                get().applyFiltersAndPaginate(page)
            },

            addToHistory: (term: string) => {
                const trimmed = (term || '').trim()
                if (!trimmed) return

                set(state => ({
                    searchHistory: [
                        trimmed,
                        ...state.searchHistory.filter(t => t !== trimmed)
                    ].slice(0, MAX_HISTORY_ITEMS)
                }))
            },

            applyFiltersAndPaginate: (page: number) => {
                const { allAirports, searchTerm } = get()
                const term = (searchTerm || '').trim().toLowerCase()

                const filtered = term
                    ? allAirports.filter(a =>
                        (a.airport_name || '').toLowerCase().includes(term) ||
                        (a.iata_code || '').toLowerCase().includes(term) ||
                        (a.icao_code || '').toLowerCase().includes(term)
                    )
                    : allAirports

                const total = filtered.length
                const totalPages = Math.max(1, Math.ceil(total / ITEMS_PER_PAGE))
                const currentPage = Math.min(page, totalPages)

                const start = (currentPage - 1) * ITEMS_PER_PAGE
                const end = start + ITEMS_PER_PAGE

                set({
                    airports: filtered.slice(start, end),
                    totalAirports: total,
                    totalPages,
                    currentPage,
                })
            }
        }),
        {
            name: 'airport-store',
            partialize: (state) => ({
                searchHistory: state.searchHistory
            })
        }
    )
)
