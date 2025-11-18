import { AirportFull } from '@/lib/types/airport'

const isServer = typeof window === 'undefined'

// AirportDB API response type
interface AirportDBResponse {
    name?: string
    iata_code?: string
    icao_code?: string
    city?: string
    country?: {
        name?: string
    }
    latitude?: number
    longitude?: number
    elevation?: number
    timezone?: string
    phone?: string
}

// Aviationstack airport API response
interface AviationstackAirportResponse {
    data?: Array<{
        airport_name?: string
        iata_code?: string
        icao_code?: string
        city_iata_code?: string
        country_name?: string
        latitude?: string | number
        longitude?: string | number
        timezone?: string
        gmt?: string
        phone_number?: string
        [key: string]: any
    }>
}

type AviationstackAirportData = NonNullable<AviationstackAirportResponse['data']>[number]

/**
 * Fetches complete airport details using AirportDB as primary source
 * and Aviationstack as fallback/complement
 */
export async function fetchAirportDetails(code: string): Promise<AirportFull> {
    if (!code) {
        throw new Error('Airport code is required')
    }

    const normalizedCode = code.trim().toUpperCase()
    let airportData: Partial<AirportFull> = {}
    let extraData: Record<string, any> = {}

    // Step 1: Try AirportDB (primary source)
    try {
        const airportDBData = await fetchFromAirportDB(normalizedCode)
        
        if (airportDBData) {
            airportData = {
                name: airportDBData.name || '',
                iata: airportDBData.iata_code || normalizedCode,
                icao: airportDBData.icao_code || '',
                city: airportDBData.city || '',
                country: airportDBData.country?.name || '',
                latitude: airportDBData.latitude ?? null,
                longitude: airportDBData.longitude ?? null,
                altitude: airportDBData.elevation ?? null,
                timezone: airportDBData.timezone || null,
                phone: airportDBData.phone || null,
                gmt: null,
            }
        }
    } catch (error) {
        console.warn(`AirportDB failed for ${normalizedCode}:`, error instanceof Error ? error.message : error)
    }

    // Step 2: Complement/fallback with Aviationstack
    const needsComplement = !airportData.name || !airportData.latitude || !airportData.timezone
    
    if (needsComplement) {
        try {
            const aviationData = await fetchFromAviationstack(normalizedCode)
            
            if (aviationData) {
                // Merge: AirportDB has priority, Aviationstack fills gaps
                airportData = {
                    name: airportData.name || aviationData.airport_name || '',
                    iata: airportData.iata || aviationData.iata_code || normalizedCode,
                    icao: airportData.icao || aviationData.icao_code || '',
                    city: airportData.city || aviationData.city_iata_code || '',
                    country: airportData.country || aviationData.country_name || '',
                    latitude: airportData.latitude ?? (parseFloat(String(aviationData.latitude || 0)) || null),
                    longitude: airportData.longitude ?? (parseFloat(String(aviationData.longitude || 0)) || null),
                    altitude: airportData.altitude,
                    timezone: airportData.timezone || aviationData.timezone || null,
                    phone: airportData.phone || aviationData.phone_number || null,
                    gmt: airportData.gmt || aviationData.gmt || null,
                }

                // Store extra fields from Aviationstack
                const { airport_name, iata_code, icao_code, city_iata_code, country_name, 
                        latitude, longitude, timezone, gmt, phone_number, ...rest } = aviationData
                if (Object.keys(rest).length > 0) {
                    extraData = rest
                }
            }
        } catch (error) {
            console.warn(`Aviationstack failed for ${normalizedCode}:`, error instanceof Error ? error.message : error)
        }
    }

    // Validate we have minimum required data
    if (!airportData.name && !airportData.iata) {
        throw new Error(`Airport ${normalizedCode} not found in any source`)
    }

    const result: AirportFull = {
        name: airportData.name || 'Unknown Airport',
        iata: airportData.iata || normalizedCode,
        icao: airportData.icao || '',
        city: airportData.city || '',
        country: airportData.country || '',
        latitude: airportData.latitude ?? null,
        longitude: airportData.longitude ?? null,
        altitude: airportData.altitude ?? null,
        timezone: airportData.timezone ?? null,
        phone: airportData.phone ?? null,
        gmt: airportData.gmt ?? null,
    }

    if (Object.keys(extraData).length > 0) {
        result.extraFromAviationstack = extraData
    }

    return result
}

/**
 * Fetch from AirportDB API
 */
async function fetchFromAirportDB(code: string): Promise<AirportDBResponse | null> {
    const token = process.env.AIRPORTDB_TOKEN
    
    if (!token) {
        console.warn('AIRPORTDB_TOKEN not configured')
        return null
    }

    try {
        const url = isServer 
            ? `https://airportdb.io/api/v1/airport/${code}?apiToken=${token}`
            : `/api/airport-details/${code}?source=airportdb`

        const response = await fetch(url, { 
            cache: 'no-store',
            headers: {
                'Accept': 'application/json',
            }
        })

        if (!response.ok) {
            if (response.status === 404) return null
            throw new Error(`AirportDB API error: ${response.status}`)
        }

        return await response.json()
    } catch (error) {
        throw new Error(`AirportDB fetch failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
}

/**
 * Fetch from Aviationstack API
 */
async function fetchFromAviationstack(code: string): Promise<AviationstackAirportData | null> {
    const apiKey = process.env.NEXT_PUBLIC_AVIATIONSTACK_API_KEY
    
    if (!apiKey) {
        console.warn('AVIATIONSTACK_API_KEY not configured')
        return null
    }

    try {
        const url = isServer
            ? `http://api.aviationstack.com/v1/airports?access_key=${apiKey}&iata_code=${code}`
            : `/api/airport-details/${code}?source=aviationstack`

        const response = await fetch(url, { 
            cache: 'no-store',
            headers: {
                'Accept': 'application/json',
            }
        })

        if (!response.ok) {
            throw new Error(`Aviationstack API error: ${response.status}`)
        }

        const json: AviationstackAirportResponse = await response.json()
        
        if (!json.data || json.data.length === 0) {
            return null
        }

        return json.data[0]
    } catch (error) {
        throw new Error(`Aviationstack fetch failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
}
