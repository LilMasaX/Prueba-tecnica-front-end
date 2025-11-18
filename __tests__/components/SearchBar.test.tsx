import '@testing-library/jest-dom'
import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SearchBar from '@/components/SearchBar'
import { useAirportStore } from '@/lib/store/useAirportStore'
import { useRouter } from 'next/navigation'

// Mock Next.js router
jest.mock('next/navigation', () => ({
    useRouter: jest.fn(),
}))

// Mock Zustand store
jest.mock('@/lib/store/useAirportStore', () => ({
    useAirportStore: jest.fn(),
}))

describe('SearchBar Component', () => {
    const mockPush = jest.fn()
    const mockSetSearchTerm = jest.fn()
    const mockAddToHistory = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks()
            ; (useRouter as unknown as jest.Mock).mockReturnValue({
                push: mockPush,
            })
            ; (useAirportStore as unknown as jest.Mock).mockReturnValue({
                setSearchTerm: mockSetSearchTerm,
                addToHistory: mockAddToHistory,
                searchHistory: ['Madrid', 'Barcelona'],
            })
    })

    describe('Stacked variant (Hero)', () => {
        it('renders input and button', () => {
            render(<SearchBar inline={false} />)
            expect(screen.getByPlaceholderText('Buscar aeropuertos...')).toBeInTheDocument()
            expect(screen.getByRole('button', { name: /buscar/i })).toBeInTheDocument()
        })

        it('updates input value on change', async () => {
            render(<SearchBar inline={false} />)
            const input = screen.getByPlaceholderText('Buscar aeropuertos...')

            await userEvent.type(input, 'Madrid')
            expect(input).toHaveValue('Madrid')
        })

        it('submits form with search term', async () => {
            render(<SearchBar inline={false} />)
            const input = screen.getByPlaceholderText('Buscar aeropuertos...')
            const button = screen.getByRole('button', { name: /buscar/i })

            await userEvent.type(input, 'Madrid')
            await userEvent.click(button)

            expect(mockSetSearchTerm).toHaveBeenCalledWith('Madrid')
            expect(mockAddToHistory).toHaveBeenCalledWith('Madrid')
            expect(mockPush).toHaveBeenCalledWith('/airports')
        })

        it('allows empty search term to show all airports', async () => {
            render(<SearchBar inline={false} />)
            const button = screen.getByRole('button', { name: /buscar/i })

            await userEvent.click(button)

            expect(mockSetSearchTerm).toHaveBeenCalledWith('')
            expect(mockPush).toHaveBeenCalledWith('/airports')
        })

        it('shows search history on focus', async () => {
            render(<SearchBar inline={false} />)
            const input = screen.getByPlaceholderText('Buscar aeropuertos...')

            fireEvent.focus(input)

            await waitFor(() => {
                expect(screen.getByText('Búsquedas recientes')).toBeInTheDocument()
                expect(screen.getByText('Madrid')).toBeInTheDocument()
                expect(screen.getByText('Barcelona')).toBeInTheDocument()
            })
        })

        it('selects history item and searches', async () => {
            render(<SearchBar inline={false} />)
            const input = screen.getByPlaceholderText('Buscar aeropuertos...')

            fireEvent.focus(input)

            await waitFor(() => {
                expect(screen.getByText('Madrid')).toBeInTheDocument()
            })

            const madridButton = screen.getByText('Madrid')
            await userEvent.click(madridButton)

            expect(mockSetSearchTerm).toHaveBeenCalledWith('Madrid')
            expect(mockAddToHistory).toHaveBeenCalledWith('Madrid')
        })
    })

    describe('Inline variant (Header)', () => {
        it('renders inline layout with flex row on sm+', () => {
            render(<SearchBar inline={true} className="flex-1" />)
            const form = screen.getByRole('button', { name: /buscar/i }).closest('form')
            expect(form).toHaveClass('flex-col', 'sm:flex-row')
        })

        it('submit button is full width on mobile, auto on desktop', async () => {
            render(<SearchBar inline={true} />)
            const button = screen.getByRole('button', { name: /buscar/i })
            expect(button).toHaveClass('w-full', 'sm:w-auto')
        })
    })

    describe('Accessibility', () => {
        it('has proper aria-labels', () => {
            render(<SearchBar inline={false} />)
            const input = screen.getByLabelText('Buscar aeropuertos por nombre o código')
            const button = screen.getByLabelText('Buscar')

            expect(input).toBeInTheDocument()
            expect(button).toBeInTheDocument()
        })

        it('search icon has aria-hidden', () => {
            render(<SearchBar inline={false} />)
            const svgs = document.querySelectorAll('svg[aria-hidden="true"]')
            expect(svgs.length).toBeGreaterThan(0)
        })
    })
})
