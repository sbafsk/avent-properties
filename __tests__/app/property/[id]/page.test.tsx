import { render, screen } from '@testing-library/react'
import PropertyDetailsPage from '@/app/property/[id]/page'
import { notFound } from 'next/navigation'

// Mock Next.js navigation
jest.mock('next/navigation', () => ({
    notFound: jest.fn(),
}))

// Mock Supabase client
jest.mock('@/lib/supabase/server', () => ({
    createClient: jest.fn(),
}))

// Mock all the components
jest.mock('@/components/main-layout', () => ({
    MainLayout: ({ children }: { children: React.ReactNode }) => (
        <div data-testid="main-layout">{children}</div>
    ),
}))

jest.mock('@/components/sections/property-navigation', () => ({
    PropertyNavigation: () => <div data-testid="property-navigation">Property Navigation</div>,
}))

jest.mock('@/components/sections/property-header', () => ({
    PropertyHeader: ({ property }: { property: any }) => (
        <div data-testid="property-header">Property Header: {property.title}</div>
    ),
}))

jest.mock('@/components/property-gallery', () => ({
    PropertyGallery: ({ images, title }: { images: string[], title: string }) => (
        <div data-testid="property-gallery">Gallery: {title} ({images.length} images)</div>
    ),
}))

jest.mock('@/components/sections/property-description', () => ({
    PropertyDescription: ({ description }: { description: string }) => (
        <div data-testid="property-description">{description}</div>
    ),
}))

jest.mock('@/components/property-specs', () => ({
    PropertySpecs: ({ bedrooms, bathrooms, area }: { bedrooms: number, bathrooms: number, area: number }) => (
        <div data-testid="property-specs">
            {bedrooms} bed, {bathrooms} bath, {area}m²
        </div>
    ),
}))

jest.mock('@/components/sections/property-location', () => ({
    PropertyLocation: ({ city, neighborhood }: { city: string, neighborhood: string }) => (
        <div data-testid="property-location">{city}, {neighborhood}</div>
    ),
}))

jest.mock('@/components/property-cta', () => ({
    PropertyCTA: ({ price, currency, propertyId }: { price: number, currency: string, propertyId: string }) => (
        <div data-testid="property-cta">
            {currency} {price} - Property {propertyId}
        </div>
    ),
}))

describe('PropertyDetailsPage', () => {
    const mockProperty = {
        id: '1',
        title: 'Beautiful House',
        description: 'A beautiful house in a great location',
        bedrooms: 3,
        bathrooms: 2,
        area_m2: 120,
        price: 500000,
        currency: 'USD',
        city: 'New York',
        neighborhood: 'Manhattan',
        images: ['image1.jpg', 'image2.jpg'],
        amenities: ['pool', 'garden'],
    }

    const mockSupabase = {
        from: jest.fn().mockReturnThis(),
        select: jest.fn().mockReturnThis(),
        eq: jest.fn().mockReturnThis(),
        single: jest.fn(),
    }

    beforeEach(() => {
        jest.clearAllMocks()
        const { createClient } = require('@/lib/supabase/server')
        createClient.mockResolvedValue(mockSupabase)
    })

    it('should render property details when property exists', async () => {
        mockSupabase.single.mockResolvedValue({ data: mockProperty, error: null })

        const params = Promise.resolve({ id: '1' })
        const component = await PropertyDetailsPage({ params })
        render(component)

        expect(screen.getByTestId('main-layout')).toBeInTheDocument()
        expect(screen.getByTestId('property-navigation')).toBeInTheDocument()
        expect(screen.getByTestId('property-header')).toBeInTheDocument()
        expect(screen.getByText('Property Header: Beautiful House')).toBeInTheDocument()
        expect(screen.getByTestId('property-gallery')).toBeInTheDocument()
        expect(screen.getByText('Gallery: Beautiful House (2 images)')).toBeInTheDocument()
        expect(screen.getByTestId('property-description')).toBeInTheDocument()
        expect(screen.getByText('A beautiful house in a great location')).toBeInTheDocument()
        expect(screen.getByTestId('property-specs')).toBeInTheDocument()
        expect(screen.getByText('3 bed, 2 bath, 120m²')).toBeInTheDocument()
        expect(screen.getByTestId('property-location')).toBeInTheDocument()
        expect(screen.getByText('New York, Manhattan')).toBeInTheDocument()
        expect(screen.getByTestId('property-cta')).toBeInTheDocument()
        expect(screen.getByText('USD 500000 - Property 1')).toBeInTheDocument()
    })

    it('should call notFound when property does not exist', async () => {
        mockSupabase.single.mockResolvedValue({ data: null, error: { message: 'Not found' } })

        const params = Promise.resolve({ id: 'nonexistent' })
        await PropertyDetailsPage({ params })

        expect(notFound).toHaveBeenCalled()
    })

    it('should call notFound when there is an error fetching property', async () => {
        mockSupabase.single.mockResolvedValue({ data: null, error: { message: 'Database error' } })

        const params = Promise.resolve({ id: '1' })
        await PropertyDetailsPage({ params })

        expect(notFound).toHaveBeenCalled()
    })

    it('should fetch property with correct parameters', async () => {
        mockSupabase.single.mockResolvedValue({ data: mockProperty, error: null })

        const params = Promise.resolve({ id: '1' })
        await PropertyDetailsPage({ params })

        expect(mockSupabase.from).toHaveBeenCalledWith('properties')
        expect(mockSupabase.select).toHaveBeenCalledWith('*')
        expect(mockSupabase.eq).toHaveBeenCalledWith('id', '1')
        expect(mockSupabase.single).toHaveBeenCalled()
    })

    it('should handle property with missing optional fields', async () => {
        const propertyWithMissingFields = {
            ...mockProperty,
            images: null,
            amenities: null,
        }
        mockSupabase.single.mockResolvedValue({ data: propertyWithMissingFields, error: null })

        const params = Promise.resolve({ id: '1' })
        const component = await PropertyDetailsPage({ params })
        render(component)

        expect(screen.getByText('Gallery: Beautiful House (0 images)')).toBeInTheDocument()
        expect(screen.getByTestId('property-specs')).toBeInTheDocument()
    })

    it('should render proper grid layout', async () => {
        mockSupabase.single.mockResolvedValue({ data: mockProperty, error: null })

        const params = Promise.resolve({ id: '1' })
        const component = await PropertyDetailsPage({ params })
        render(component)

        // Check for grid layout classes
        const gridContainer = screen.getByTestId('main-layout').querySelector('.grid.grid-cols-1.lg\\:grid-cols-3')
        expect(gridContainer).toBeInTheDocument()

        // Check for main content area (lg:col-span-2)
        const mainContent = gridContainer?.querySelector('.lg\\:col-span-2')
        expect(mainContent).toBeInTheDocument()

        // Check for sidebar area (lg:col-span-1)
        const sidebar = gridContainer?.querySelector('.lg\\:col-span-1')
        expect(sidebar).toBeInTheDocument()
    })
})
