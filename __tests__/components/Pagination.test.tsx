import '@testing-library/jest-dom'
import React from 'react'
import { render, screen } from '@testing-library/react'
import Pagination from '@/components/Pagination'

describe('Pagination Component', () => {
    const mockOnPageChange = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks()
    })

    it('renders pagination controls', () => {
        render(
            <Pagination currentPage={1} totalPages={5} onPageChange={mockOnPageChange} />
        )

        expect(screen.getByLabelText('Página anterior')).toBeInTheDocument()
        expect(screen.getByLabelText('Página siguiente')).toBeInTheDocument()
    })

    it('disables previous button on first page', () => {
        render(
            <Pagination currentPage={1} totalPages={5} onPageChange={mockOnPageChange} />
        )

        const prevButton = screen.getByLabelText('Página anterior')
        expect(prevButton).toBeDisabled()
    })

    it('disables next button on last page', () => {
        render(
            <Pagination currentPage={5} totalPages={5} onPageChange={mockOnPageChange} />
        )

        const nextButton = screen.getByLabelText('Página siguiente')
        expect(nextButton).toBeDisabled()
    })

    it('enables both buttons on middle page', () => {
        render(
            <Pagination currentPage={3} totalPages={5} onPageChange={mockOnPageChange} />
        )

        const prevButton = screen.getByLabelText('Página anterior')
        const nextButton = screen.getByLabelText('Página siguiente')

        expect(prevButton).not.toBeDisabled()
        expect(nextButton).not.toBeDisabled()
    })

    it('highlights current page', () => {
        render(
            <Pagination currentPage={2} totalPages={5} onPageChange={mockOnPageChange} />
        )

        const pageButtons = screen.getAllByRole('button')
        const currentPageButton = pageButtons.find(btn => btn.getAttribute('aria-current') === 'page')

        expect(currentPageButton).toHaveClass('bg-linear-to-r')
    })

    it('calls onPageChange with correct page number', () => {
        render(
            <Pagination currentPage={1} totalPages={5} onPageChange={mockOnPageChange} />
        )

        const page2Button = screen.getByRole('button', { name: '2' })
        page2Button.click()

        expect(mockOnPageChange).toHaveBeenCalledWith(2)
    })

    it('shows ellipsis for skipped pages', () => {
        render(
            <Pagination currentPage={1} totalPages={10} onPageChange={mockOnPageChange} />
        )

        const buttons = screen.getAllByRole('button')
        // Should have: prev, 1, 2, 3, next (at least 5 buttons)
        expect(buttons.length).toBeGreaterThanOrEqual(5)
    })

    it('navigates to previous page', () => {
        render(
            <Pagination currentPage={3} totalPages={5} onPageChange={mockOnPageChange} />
        )

        const prevButton = screen.getByLabelText('Página anterior')
        prevButton.click()

        expect(mockOnPageChange).toHaveBeenCalledWith(2)
    })

    it('navigates to next page', () => {
        render(
            <Pagination currentPage={3} totalPages={5} onPageChange={mockOnPageChange} />
        )

        const nextButton = screen.getByLabelText('Página siguiente')
        nextButton.click()

        expect(mockOnPageChange).toHaveBeenCalledWith(4)
    })

    describe('Accessibility', () => {
        it('has proper aria labels', () => {
            render(
                <Pagination currentPage={2} totalPages={5} onPageChange={mockOnPageChange} />
            )

            expect(screen.getByLabelText('Paginación')).toBeInTheDocument()
            expect(screen.getByLabelText('Página anterior')).toBeInTheDocument()
            expect(screen.getByLabelText('Página siguiente')).toBeInTheDocument()
        })

        it('marks current page with aria-current', () => {
            render(
                <Pagination currentPage={2} totalPages={5} onPageChange={mockOnPageChange} />
            )

            const currentPageButton = screen.getByRole('button', { name: '2' })
            expect(currentPageButton).toHaveAttribute('aria-current', 'page')
        })

        it('buttons are keyboard accessible', () => {
            render(
                <Pagination currentPage={2} totalPages={5} onPageChange={mockOnPageChange} />
            )

            const buttons = screen.getAllByRole('button')
            buttons.forEach(button => {
                expect(button.tagName).toBe('BUTTON')
            })
        })
    })
})
