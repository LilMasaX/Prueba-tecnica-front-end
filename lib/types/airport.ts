export interface Airport {
    id: string
    airport_name: string
    iata_code: string
    icao_code: string
    latitude: number
    longitude: number
    country_name: string
    city: string
    timezone?: string
    gmt?: string
}

export interface AirportListResponse {
    data: Airport[]
    pagination: {
        limit: number
        offset: number
        count: number
        total: number
    }
}

// Full airport details from combined sources (AirportDB + Aviationstack)
export interface AirportFull {
    name: string
    iata: string
    icao: string
    city: string
    country: string
    timezone: string | null
    latitude: number | null
    longitude: number | null
    altitude: number | null
    phone: string | null
    gmt: string | null
    
    // Extra data from Aviationstack (when available)
    extraFromAviationstack?: Record<string, any>
}
