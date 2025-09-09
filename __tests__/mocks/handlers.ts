import { http, HttpResponse } from 'msw';

// Mock data
const mockProperties = [
    {
        id: '1',
        title: 'Luxury Beachfront Villa',
        city: 'Punta del Este',
        neighborhood: 'La Barra',
        price: 1200000,
        currency: 'USD',
        bedrooms: 4,
        bathrooms: 3,
        area_m2: 250,
        property_type: 'Villa',
        images: ['/images/villa1.jpg', '/images/villa2.jpg'],
        amenities: ['pool', 'beachfront', 'garden'],
        description: 'Stunning beachfront villa with panoramic ocean views.',
        featured: true,
    },
    {
        id: '2',
        title: 'Modern Apartment in Downtown',
        city: 'Montevideo',
        neighborhood: 'Pocitos',
        price: 450000,
        currency: 'USD',
        bedrooms: 2,
        bathrooms: 2,
        area_m2: 120,
        property_type: 'Apartment',
        images: ['/images/apt1.jpg'],
        amenities: ['parking', 'elevator'],
        description: 'Modern apartment in the heart of Pocitos.',
        featured: false,
    },
    {
        id: '3',
        title: 'Countryside Estate',
        city: 'Colonia',
        neighborhood: 'Carmelo',
        price: 800000,
        currency: 'USD',
        bedrooms: 5,
        bathrooms: 4,
        area_m2: 400,
        property_type: 'Estate',
        images: ['/images/estate1.jpg', '/images/estate2.jpg'],
        amenities: ['pool', 'tennis', 'vineyard'],
        description: 'Spacious countryside estate with vineyard.',
        featured: true,
    },
];

const mockUser = {
    id: 'user-1',
    email: 'test@example.com',
    name: 'Test User',
    role: 'user',
};

const mockBookings = [
    {
        id: 'booking-1',
        propertyId: '1',
        userId: 'user-1',
        date: '2024-02-15',
        time: '10:00',
        status: 'confirmed',
        contactInfo: {
            name: 'Test User',
            email: 'test@example.com',
            phone: '123-456-7890',
        },
    },
];

// GraphQL handlers
export const graphqlHandlers = [
    // Properties query
    http.post('/api/graphql', async ({ request }) => {
        const body = await request.json() as { query: string };
        const { query } = body;

        if (query.includes('properties')) {
            return HttpResponse.json({
                data: {
                    properties: mockProperties,
                },
            });
        }

        if (query.includes('property(')) {
            const propertyId = query.match(/property\(id:\s*"([^"]+)"/)?.[1];
            const property = mockProperties.find(p => p.id === propertyId);

            return HttpResponse.json({
                data: {
                    property: property || null,
                },
            });
        }

        if (query.includes('createProperty')) {
            return HttpResponse.json({
                data: {
                    createProperty: {
                        ...mockProperties[0],
                        id: 'new-property-id',
                    },
                },
            });
        }

        return HttpResponse.json({
            data: null,
            errors: [{ message: 'Query not found' }],
        });
    }),

    // Properties GET endpoint
    http.get('/api/graphql', ({ request }) => {
        const url = new URL(request.url);
        const query = url.searchParams.get('query');

        if (query?.includes('properties')) {
            return HttpResponse.json({
                data: {
                    properties: mockProperties,
                },
            });
        }

        return HttpResponse.json({
            data: null,
            errors: [{ message: 'Query not found' }],
        });
    }),
];

// Auth handlers
export const authHandlers = [
    // Auth confirmation
    http.get('/auth/confirm', ({ request }) => {
        const url = new URL(request.url);
        const token_hash = url.searchParams.get('token_hash');
        const type = url.searchParams.get('type');

        if (token_hash && type) {
            // Simulate successful verification
            return new Response(null, {
                status: 302,
                headers: {
                    Location: '/dashboard',
                },
            });
        }

        // Simulate failed verification
        return new Response(null, {
            status: 302,
            headers: {
                Location: '/error',
            },
        });
    }),

    // Sign in
    http.post('/auth/signin', async ({ request }) => {
        const body = await request.json() as { email: string; password: string };
        const { email, password } = body;

        if (email === 'test@example.com' && password === 'password') {
            return HttpResponse.json({
                user: mockUser,
                session: {
                    access_token: 'mock-access-token',
                    refresh_token: 'mock-refresh-token',
                },
            });
        }

        return HttpResponse.json(
            { error: 'Invalid credentials' },
            { status: 401 }
        );
    }),

    // Sign up
    http.post('/auth/signup', async ({ request }) => {
        const body = await request.json() as { email: string; password: string; name: string };
        const { email, password, name } = body;

        return HttpResponse.json({
            user: {
                ...mockUser,
                email,
                name,
            },
            session: {
                access_token: 'mock-access-token',
                refresh_token: 'mock-refresh-token',
            },
        });
    }),
];

// Property handlers
export const propertyHandlers = [
    // Get property by ID
    http.get('/api/properties/:id', ({ params }) => {
        const { id } = params;
        const property = mockProperties.find(p => p.id === id);

        if (!property) {
            return HttpResponse.json(
                { error: 'Property not found' },
                { status: 404 }
            );
        }

        return HttpResponse.json({ property });
    }),

    // Get all properties
    http.get('/api/properties', ({ request }) => {
        const url = new URL(request.url);
        const city = url.searchParams.get('city');
        const propertyType = url.searchParams.get('property_type');
        const minPrice = url.searchParams.get('min_price');
        const maxPrice = url.searchParams.get('max_price');

        let filteredProperties = mockProperties;

        if (city) {
            filteredProperties = filteredProperties.filter(p => p.city === city);
        }

        if (propertyType) {
            filteredProperties = filteredProperties.filter(p => p.property_type === propertyType);
        }

        if (minPrice) {
            filteredProperties = filteredProperties.filter(p => p.price >= parseInt(minPrice));
        }

        if (maxPrice) {
            filteredProperties = filteredProperties.filter(p => p.price <= parseInt(maxPrice));
        }

        return HttpResponse.json({ properties: filteredProperties });
    }),
];

// Booking handlers
export const bookingHandlers = [
    // Create booking
    http.post('/api/bookings', async ({ request }) => {
        const body = await request.json() as Record<string, any>;
        const newBooking = {
            id: `booking-${Date.now()}`,
            ...body,
            status: 'confirmed',
        };

        return HttpResponse.json({ booking: newBooking }, { status: 201 });
    }),

    // Get user bookings
    http.get('/api/bookings', ({ request }) => {
        const url = new URL(request.url);
        const userId = url.searchParams.get('user_id');

        if (userId) {
            const userBookings = mockBookings.filter(b => b.userId === userId);
            return HttpResponse.json({ bookings: userBookings });
        }

        return HttpResponse.json({ bookings: mockBookings });
    }),

    // Update booking
    http.put('/api/bookings/:id', async ({ params, request }) => {
        const { id } = params;
        const body = await request.json() as Record<string, any>;

        const booking = mockBookings.find(b => b.id === id);
        if (!booking) {
            return HttpResponse.json(
                { error: 'Booking not found' },
                { status: 404 }
            );
        }

        const updatedBooking = { ...booking, ...body };
        return HttpResponse.json({ booking: updatedBooking });
    }),

    // Cancel booking
    http.delete('/api/bookings/:id', ({ params }) => {
        const { id } = params;
        const booking = mockBookings.find(b => b.id === id);

        if (!booking) {
            return HttpResponse.json(
                { error: 'Booking not found' },
                { status: 404 }
            );
        }

        return HttpResponse.json({ message: 'Booking cancelled' });
    }),
];

// Combine all handlers
export const handlers = [
    ...graphqlHandlers,
    ...authHandlers,
    ...propertyHandlers,
    ...bookingHandlers,
];
