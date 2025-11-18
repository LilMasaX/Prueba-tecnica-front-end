import { NextRequest, NextResponse } from 'next/server'

const API_KEY = process.env.NEXT_PUBLIC_AVIATIONSTACK_API_KEY || ''
const BASE_URL = 'http://api.aviationstack.com/v1'

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams
    const limit = searchParams.get('limit') || '5'
    const offset = searchParams.get('offset') || '0'

    const url = new URL(`${BASE_URL}/flights`)
    url.searchParams.append('access_key', API_KEY)
    url.searchParams.append('limit', limit)
    url.searchParams.append('offset', offset)

    try {
        const response = await fetch(url.toString())

        if (!response.ok) {
            const errorData = await response.json().catch(() => null)
            return NextResponse.json(
                { error: errorData?.error?.message || 'API error' },
                { status: response.status }
            )
        }

        const data = await response.json()
        return NextResponse.json(data)
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch flights' },
            { status: 500 }
        )
    }
}
