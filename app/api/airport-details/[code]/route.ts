import { NextRequest, NextResponse } from 'next/server'

const AIRPORTDB_TOKEN = process.env.AIRPORTDB_TOKEN || ''
const AVIATIONSTACK_KEY = process.env.NEXT_PUBLIC_AVIATIONSTACK_API_KEY || ''

interface RouteContext {
    params: Promise<{
        code: string
    }>
}

export async function GET(request: NextRequest, context: RouteContext) {
    const { code } = await context.params
    const searchParams = request.nextUrl.searchParams
    const source = searchParams.get('source') || 'airportdb'

    if (!code) {
        return NextResponse.json(
            { error: 'Airport code is required' },
            { status: 400 }
        )
    }

    const normalizedCode = code.trim().toUpperCase()

    try {
        if (source === 'airportdb') {
            return await fetchAirportDB(normalizedCode)
        } else if (source === 'aviationstack') {
            return await fetchAviationstack(normalizedCode)
        } else {
            return NextResponse.json(
                { error: 'Invalid source parameter' },
                { status: 400 }
            )
        }
    } catch (error) {
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Failed to fetch airport details' },
            { status: 500 }
        )
    }
}

async function fetchAirportDB(code: string) {
    if (!AIRPORTDB_TOKEN) {
        return NextResponse.json(
            { error: 'AirportDB token not configured' },
            { status: 500 }
        )
    }

    const url = `https://airportdb.io/api/v1/airport/${code}?apiToken=${AIRPORTDB_TOKEN}`

    try {
        const response = await fetch(url, {
            headers: {
                'Accept': 'application/json',
            },
        })

        if (!response.ok) {
            if (response.status === 404) {
                return NextResponse.json(
                    { error: 'Airport not found' },
                    { status: 404 }
                )
            }
            const errorData = await response.json().catch(() => null)
            return NextResponse.json(
                { error: errorData?.message || 'AirportDB API error' },
                { status: response.status }
            )
        }

        const data = await response.json()
        return NextResponse.json(data)
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch from AirportDB' },
            { status: 500 }
        )
    }
}

async function fetchAviationstack(code: string) {
    if (!AVIATIONSTACK_KEY) {
        return NextResponse.json(
            { error: 'Aviationstack API key not configured' },
            { status: 500 }
        )
    }

    const url = `http://api.aviationstack.com/v1/airports?access_key=${AVIATIONSTACK_KEY}&iata_code=${code}`

    try {
        const response = await fetch(url, {
            headers: {
                'Accept': 'application/json',
            },
        })

        if (!response.ok) {
            const errorData = await response.json().catch(() => null)
            return NextResponse.json(
                { error: errorData?.error?.message || 'Aviationstack API error' },
                { status: response.status }
            )
        }

        const data = await response.json()
        
        if (!data.data || data.data.length === 0) {
            return NextResponse.json(
                { error: 'Airport not found' },
                { status: 404 }
            )
        }

        return NextResponse.json(data)
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch from Aviationstack' },
            { status: 500 }
        )
    }
}
