import '@testing-library/jest-dom'
import React from 'react'
import { render, screen } from '@testing-library/react'
import AirportCard from '@/components/AirportCard'
import { Airport } from '@/lib/types/airport'

// Mock Next.js Link
jest.mock('next/link', () => {
    return ({ children, href }: { children: React.ReactNode; href: string }) => (
        <a href={href}>{children}</a>
    )
})

describe('AirportCard Component', () => {
    const mockAirport: Airport = {
        id: '1',
        airport_name: 'Madrid-Barajas',
        iata_code: 'MAD',
        icao_code: 'LEMD',
        latitude: 40.4719,
        longitude: -3.6289,
        country_name: 'Spain',
        city: 'Madrid',
        timezone: 'Europe/Madrid',
    }

    it('renders airport card with all information', () => {
        render(<AirportCard airport={mockAirport} />)

        expect(screen.getByText('Madrid-Barajas')).toBeInTheDocument()
        expect(screen.getByText('Madrid, Spain')).toBeInTheDocument()
        expect(screen.getByText('MAD')).toBeInTheDocument()
    })

    it('displays city and country when both available', () => {
        render(<AirportCard airport={mockAirport} />)
        expect(screen.getByText('Madrid, Spain')).toBeInTheDocument()
    })

    it('displays only country when city is missing', () => {
        const airportWithoutCity: Airport = {
            ...mockAirport,
            city: '',
        }
        render(<AirportCard airport={airportWithoutCity} />)
        expect(screen.getByText('Spain')).toBeInTheDocument()
    })

    it('displays "Ubicación no disponible" when both city and country missing', () => {
        const airportWithoutLocation: Airport = {
            ...mockAirport,
            city: '',
            country_name: '',
        }
        render(<AirportCard airport={airportWithoutLocation} />)
        expect(screen.getByText('Ubicación no disponible')).toBeInTheDocument()
    })

    it('displays fallback name when airport_name is empty', () => {
        const airportWithoutName: Airport = {
            ...mockAirport,
            airport_name: '',
        }
        render(<AirportCard airport={airportWithoutName} />)
        expect(screen.getByText('Aeropuerto')).toBeInTheDocument()
    })

    it('links to correct airport detail page', () => {
        render(<AirportCard airport={mockAirport} />)
        const link = screen.getByRole('link')
        expect(link).toHaveAttribute('href', '/airport/MAD')
    })

    it('has plane icon visible', () => {
        render(<AirportCard airport={mockAirport} />)
        // Icon is marked as aria-hidden, so we look for SVG elements directly
        const svgs = document.querySelectorAll('svg[aria-hidden="true"]')
        expect(svgs.length).toBeGreaterThan(0)
    })

    it('applies hover effects classes', () => {
        render(<AirportCard airport={mockAirport} />)
        const card = screen.getByText('Madrid-Barajas').closest('a')?.querySelector('div')
        expect(card).toHaveClass('hover:scale-[1.02]')
    })

    describe('Responsive design', () => {
        it('has responsive height classes', () => {
            render(<AirportCard airport={mockAirport} />)
            const card = screen.getByText('Madrid-Barajas').closest('a')?.querySelector('div')
            expect(card).toHaveClass('h-40')
        })

        it('truncates long airport names', () => {
            const longNameAirport: Airport = {
                ...mockAirport,
                airport_name: 'This is a very long airport name that should be truncated in the display',
            }
            render(<AirportCard airport={longNameAirport} />)
            const nameElement = screen.getByText(/This is a very long/)
            expect(nameElement).toHaveClass('line-clamp-1')
        })
    })

    describe('Accessibility', () => {
        it('has semantic HTML structure', () => {
            const { container } = render(<AirportCard airport={mockAirport} />)
            const link = container.querySelector('a')
            expect(link).toBeInTheDocument()
        })

        it('link is properly formatted', () => {
            render(<AirportCard airport={mockAirport} />)
            const link = screen.getByRole('link')
            expect(link).toBeInTheDocument()
            expect(link).toHaveAttribute('href')
        })

        it('plane background image is marked as decorative', () => {
            const { container } = render(<AirportCard airport={mockAirport} />)
            const bgImage = container.querySelector('[aria-hidden="true"]')
            expect(bgImage).toBeInTheDocument()
        })
    })
})
