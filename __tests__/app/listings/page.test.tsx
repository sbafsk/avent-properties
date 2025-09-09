import { render, screen } from '@testing-library/react'
import ListingsPage from '@/app/listings/page'

// Mock the components
jest.mock('@/components/main-layout', () => ({
    MainLayout: ({ children }: { children: React.ReactNode }) => (
        <div data-testid="main-layout">{children}</div>
    ),
}))

jest.mock('@/components/sections/listings-header', () => ({
    ListingsHeader: () => <div data-testid="listings-header">Listings Header</div>,
}))

jest.mock('@/components/listings-with-filters', () => ({
    ListingsWithFilters: () => <div data-testid="listings-with-filters">Listings with Filters</div>,
}))

describe('ListingsPage', () => {
    it('should render the main layout', () => {
        render(<ListingsPage />)

        expect(screen.getByTestId('main-layout')).toBeInTheDocument()
    })

    it('should render the listings header', () => {
        render(<ListingsPage />)

        expect(screen.getByTestId('listings-header')).toBeInTheDocument()
        expect(screen.getByText('Listings Header')).toBeInTheDocument()
    })

    it('should render the listings with filters component', () => {
        render(<ListingsPage />)

        expect(screen.getByTestId('listings-with-filters')).toBeInTheDocument()
        expect(screen.getByText('Listings with Filters')).toBeInTheDocument()
    })

    it('should have proper container structure', () => {
        render(<ListingsPage />)

        // Check for the main container classes
        const container = screen.getByTestId('main-layout').querySelector('.pt-24.px-4')
        expect(container).toBeInTheDocument()

        const maxWidthContainer = container?.querySelector('.max-w-7xl.mx-auto')
        expect(maxWidthContainer).toBeInTheDocument()
    })

    it('should render all components in correct order', () => {
        render(<ListingsPage />)

        const mainLayout = screen.getByTestId('main-layout')
        const listingsHeader = screen.getByTestId('listings-header')
        const listingsWithFilters = screen.getByTestId('listings-with-filters')

        // Check that components are rendered in the correct order
        expect(mainLayout).toContainElement(listingsHeader)
        expect(mainLayout).toContainElement(listingsWithFilters)

        // Check that listings header comes before listings with filters
        const container = mainLayout.querySelector('.max-w-7xl.mx-auto')
        const children = Array.from(container?.children || [])
        const headerIndex = children.indexOf(listingsHeader)
        const filtersIndex = children.indexOf(listingsWithFilters)

        expect(headerIndex).toBeLessThan(filtersIndex)
    })
})
