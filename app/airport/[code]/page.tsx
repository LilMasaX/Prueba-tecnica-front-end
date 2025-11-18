import { fetchAirportDetails } from '@/lib/api/airport'
import { notFound } from 'next/navigation'
import AirportDetailClient from './AirportDetailClient'

interface PageProps {
    params: Promise<{
        code: string
    }>
}

export default async function AirportDetailPage({ params }: PageProps) {
    const { code } = await params
    
    try {
        const airport = await fetchAirportDetails(code)
        return <AirportDetailClient airport={airport} />
    } catch (error) {
        console.error(`Failed to fetch airport ${code}:`, error)
        notFound()
    }
}

export async function generateMetadata({ params }: PageProps) {
    const { code } = await params
    
    try {
        const airport = await fetchAirportDetails(code)
        return {
            title: `${airport.name} (${airport.iata}) - SkyConnect Explorer`,
            description: `Información sobre ${airport.name} en ${airport.city}, ${airport.country}`
        }
    } catch (error) {
        return {
            title: 'Aeropuerto no encontrado - SkyConnect Explorer'
        }
    }
}
