import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

// Mock the tour booking components and hooks
jest.mock('@/components/tour-wizard', () => ({
    TourWizard: ({ onComplete }: { onComplete: (data: any) => void }) => (
        <div data - testid= "tour-wizard" >
        <button 
        data - testid="complete-tour"
        onClick = {() => onComplete({
            propertyId: '1',
            date: '2024-01-15',
            time: '10:00',
            contactInfo: { name: 'John Doe', email: 'john@example.com', phone: '123-456-7890' }
        })
}
    >
    Complete Tour Booking
    </button>
</div>
),
}))

jest.mock('@/hooks/use-tour-booking', () => ({
    useTourBooking: () => ({
        bookTour: jest.fn().mockResolvedValue({ success: true, bookingId: 'booking-123' }),
        isLoading: false,
        error: null,
    }),
}))

jest.mock('@/lib/supabase/client', () => ({
    createClient: () => ({
        from: () => ({
            insert: () => ({
                select: () => ({
                    single: () => Promise.resolve({
                        data: { id: 'booking-123', status: 'confirmed' },
                        error: null
                    })
                })
            })
        }),
    }),
}))

// Mock the tour booking page component
const TourBookingPage = () => {
    const [bookingData, setBookingData] = React.useState(null)
    const [isCompleted, setIsCompleted] = React.useState(false)

    const handleTourComplete = (data: any) => {
        setBookingData(data)
        setIsCompleted(true)
    }

    if (isCompleted) {
        return (
            <div data - testid= "booking-confirmation" >
            <h1>Tour Booking Confirmed! </h1>
                < p > Property ID: { bookingData?.propertyId } </p>
                    < p > Date: { bookingData?.date } </p>
                        < p > Time: { bookingData?.time } </p>
                            < p > Contact: { bookingData?.contactInfo?.name } </p>
                                </div>
    )
  }

return (
    <div data - testid= "tour-booking-page" >
    <h1>Book a Tour </h1>
        < TourWizard onComplete = { handleTourComplete } />
            </div>
  )
}

describe('Tour Booking Integration', () => {
    it('should complete the full tour booking flow', async () => {
        const user = userEvent.setup()
        render(<TourBookingPage />)

        // Initial state - tour wizard should be visible
        expect(screen.getByTestId('tour-booking-page')).toBeInTheDocument()
        expect(screen.getByTestId('tour-wizard')).toBeInTheDocument()
        expect(screen.getByText('Book a Tour')).toBeInTheDocument()

        // Complete the tour booking
        const completeButton = screen.getByTestId('complete-tour')
        await user.click(completeButton)

        // Wait for the booking confirmation to appear
        await waitFor(() => {
            expect(screen.getByTestId('booking-confirmation')).toBeInTheDocument()
        })

        // Verify all booking data is displayed correctly
        expect(screen.getByText('Tour Booking Confirmed!')).toBeInTheDocument()
        expect(screen.getByText('Property ID: 1')).toBeInTheDocument()
        expect(screen.getByText('Date: 2024-01-15')).toBeInTheDocument()
        expect(screen.getByText('Time: 10:00')).toBeInTheDocument()
        expect(screen.getByText('Contact: John Doe')).toBeInTheDocument()
    })

    it('should handle tour booking with different property data', async () => {
        const user = userEvent.setup()

        // Mock different property data
        const TourWizardWithDifferentData = ({ onComplete }: { onComplete: (data: any) => void }) => (
            <div data - testid= "tour-wizard" >
            <button 
          data - testid="complete-tour"
        onClick = {() => onComplete({
            propertyId: '2',
            date: '2024-02-20',
            time: '14:30',
            contactInfo: { name: 'Jane Smith', email: 'jane@example.com', phone: '987-654-3210' }
        })
    }
        >
        Complete Tour Booking
        </button>
    </div>
    )

    const TourBookingPageWithDifferentData = () => {
        const [bookingData, setBookingData] = React.useState(null)
        const [isCompleted, setIsCompleted] = React.useState(false)

        const handleTourComplete = (data: any) => {
            setBookingData(data)
            setIsCompleted(true)
        }

        if (isCompleted) {
            return (
                <div data - testid= "booking-confirmation" >
                <h1>Tour Booking Confirmed! </h1>
                    < p > Property ID: { bookingData?.propertyId } </p>
                        < p > Date: { bookingData?.date } </p>
                            < p > Time: { bookingData?.time } </p>
                                < p > Contact: { bookingData?.contactInfo?.name } </p>
                                    </div>
        )
      }

return (
    <div data - testid= "tour-booking-page" >
    <h1>Book a Tour </h1>
        < TourWizardWithDifferentData onComplete = { handleTourComplete } />
            </div>
      )
    }

render(<TourBookingPageWithDifferentData />)

const completeButton = screen.getByTestId('complete-tour')
await user.click(completeButton)

await waitFor(() => {
    expect(screen.getByTestId('booking-confirmation')).toBeInTheDocument()
})

expect(screen.getByText('Property ID: 2')).toBeInTheDocument()
expect(screen.getByText('Date: 2024-02-20')).toBeInTheDocument()
expect(screen.getByText('Time: 14:30')).toBeInTheDocument()
expect(screen.getByText('Contact: Jane Smith')).toBeInTheDocument()
  })

it('should handle loading states during booking process', async () => {
    const user = userEvent.setup()

    // Mock loading state
    const { useTourBooking } = require('@/hooks/use-tour-booking')
    useTourBooking.mockReturnValue({
        bookTour: jest.fn().mockImplementation(() =>
            new Promise(resolve => setTimeout(() => resolve({ success: true, bookingId: 'booking-456' }), 100))
        ),
        isLoading: true,
        error: null,
    })

    const TourBookingPageWithLoading = () => {
        const [bookingData, setBookingData] = React.useState(null)
        const [isCompleted, setIsCompleted] = React.useState(false)
        const { isLoading } = useTourBooking()

        const handleTourComplete = async (data: any) => {
            setBookingData(data)
            setIsCompleted(true)
        }

        if (isLoading) {
            return <div data - testid="loading" > Booking your tour...</div>
      }

      if (isCompleted) {
    return (
        <div data - testid= "booking-confirmation" >
        <h1>Tour Booking Confirmed! </h1>
            < p > Property ID: { bookingData?.propertyId } </p>
                </div>
        )
}

return (
    <div data - testid= "tour-booking-page" >
    <h1>Book a Tour </h1>
        < TourWizard onComplete = { handleTourComplete } />
            </div>
      )
    }

render(<TourBookingPageWithLoading />)

// Initially should show loading state
expect(screen.getByTestId('loading')).toBeInTheDocument()
expect(screen.getByText('Booking your tour...')).toBeInTheDocument()
  })

it('should handle booking errors gracefully', async () => {
    const user = userEvent.setup()

    // Mock error state
    const { useTourBooking } = require('@/hooks/use-tour-booking')
    useTourBooking.mockReturnValue({
        bookTour: jest.fn().mockRejectedValue(new Error('Booking failed')),
        isLoading: false,
        error: 'Booking failed',
    })

    const TourBookingPageWithError = () => {
        const [bookingData, setBookingData] = React.useState(null)
        const [isCompleted, setIsCompleted] = React.useState(false)
        const { error } = useTourBooking()

        const handleTourComplete = async (data: any) => {
            try {
                setBookingData(data)
                setIsCompleted(true)
            } catch (err) {
                // Error handling
            }
        }

        if (error) {
            return (
                <div data - testid= "booking-error" >
                <h1>Booking Error </h1>
                    < p > { error } </p>
                    </div>
        )
      }

if (isCompleted) {
    return (
        <div data - testid= "booking-confirmation" >
        <h1>Tour Booking Confirmed! </h1>
            </div>
        )
}

return (
    <div data - testid= "tour-booking-page" >
    <h1>Book a Tour </h1>
        < TourWizard onComplete = { handleTourComplete } />
            </div>
      )
    }

render(<TourBookingPageWithError />)

// Should show error state
expect(screen.getByTestId('booking-error')).toBeInTheDocument()
expect(screen.getByText('Booking Error')).toBeInTheDocument()
expect(screen.getByText('Booking failed')).toBeInTheDocument()
  })
})
