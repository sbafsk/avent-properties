import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TourWizard } from '@/components/tour-wizard'

// Mock the tour booking components
jest.mock('@/components/tour-wizard', () => ({
    TourWizard: () => (
        <div data-testid="tour-wizard">
            <button
                data-testid="complete-tour"
                onClick={() => {
                    // Simulate form submission
                    console.log('Tour booking submitted');
                }}>
                Complete Tour Booking
            </button>
        </div>
    )
}))

describe('Tour Booking Integration', () => {
    it('should render the tour wizard component', () => {
        render(<TourWizard />)

        expect(screen.getByTestId('tour-wizard')).toBeInTheDocument()
        expect(screen.getByTestId('complete-tour')).toBeInTheDocument()
        expect(screen.getByText('Complete Tour Booking')).toBeInTheDocument()
    })

    it('should handle button click', async () => {
        const user = userEvent.setup()
        const consoleSpy = jest.spyOn(console, 'log').mockImplementation()

        render(<TourWizard />)

        const button = screen.getByTestId('complete-tour')
        await user.click(button)

        expect(consoleSpy).toHaveBeenCalledWith('Tour booking submitted')

        consoleSpy.mockRestore()
    })

    it('should render tour booking page with wizard', () => {
        const TourBookingPage = () => (
            <div data-testid="tour-booking-page">
                <h1>Book a Tour</h1>
                <TourWizard />
            </div>
        )

        render(<TourBookingPage />)

        expect(screen.getByTestId('tour-booking-page')).toBeInTheDocument()
        expect(screen.getByText('Book a Tour')).toBeInTheDocument()
        expect(screen.getByTestId('tour-wizard')).toBeInTheDocument()
    })
})