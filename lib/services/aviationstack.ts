import { Airport, AirportListResponse } from '@/lib/types/airport'

// AviationStack API client
const isServer = typeof window === 'undefined'
const EXTERNAL_API_URL = 'http://api.aviationstack.com/v1'
const INTERNAL_AIRPORTS_API_URL = '/api/airports'
const API_KEY = process.env.NEXT_PUBLIC_AVIATIONSTACK_API_KEY || ''

interface AviationStackAirport {
    airport_iata?: string
    airport_icao?: string
    airport_name?: string
    city_iata?: string
    country_iso2?: string
    country_name?: string
    country_iso3?: string
    gmt?: string
    phone_number?: string
    timezone?: string
}

export class AviationStackService {
    private static async fetchExternal<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
        const url = new URL(`${EXTERNAL_API_URL}${endpoint}`)
        url.searchParams.append('access_key', API_KEY)
        Object.entries(params).forEach(([k, v]) => url.searchParams.append(k, v))
        const res = await fetch(url.toString(), { cache: 'no-store' })
        if (!res.ok) {
            const err = await res.json().catch(() => null)
            throw new Error(err?.error?.message || `API error: ${res.status}`)
        }
        return res.json()
    }

    private static async fetchInternal<T>(params: Record<string, string> = {}): Promise<T> {
        const url = new URL(INTERNAL_AIRPORTS_API_URL, window.location.origin)
        Object.entries(params).forEach(([k, v]) => url.searchParams.append(k, v))
        const res = await fetch(url.toString(), { cache: 'no-store' })
        if (!res.ok) {
            const err = await res.json().catch(() => null)
            throw new Error(err?.error || `API error: ${res.status}`)
        }
        return res.json()
    }

    static async getAirports(limit = 20, offset = 0): Promise<{ data: AviationStackAirport[] }> {
        const params = { limit: String(limit), offset: String(offset) }
        if (isServer) {
            return this.fetchExternal<{ data: AviationStackAirport[] }>('/airports', params)
        }
        return this.fetchInternal<{ data: AviationStackAirport[] }>(params)
    }

    static async getAirportsFromFlights(limit = 20): Promise<AirportListResponse> {
        const response = await this.getAirports(limit)
        const data = response.data.map((airport: AviationStackAirport) => ({
            id: airport.airport_iata || airport.airport_icao || airport.airport_name || '',
            airport_name: airport.airport_name || '',
            iata_code: airport.airport_iata || '',
            icao_code: airport.airport_icao || '',
            latitude: 0,
            longitude: 0,
            country_name: airport.country_name || '',
            city: airport.city_iata || '',
            timezone: airport.timezone,
            gmt: airport.gmt,
        }))

        return {
            data,
            pagination: {
                limit,
                offset: 0,
                count: data.length,
                total: data.length,
            },
        }
    }

    static async getAirportByCode(code: string, limit = 20): Promise<Airport | null> {
        if (!code) return null
        const target = code.trim().toUpperCase()
        const { data } = await this.getAirportsFromFlights(limit)
        const found = data.find((a) =>
            (a.iata_code && a.iata_code.toUpperCase() === target) ||
            (a.icao_code && a.icao_code.toUpperCase() === target) ||
            (a.id && a.id.toUpperCase() === target)
        )
        return found || null
    }
}
