import type { Meta, StoryObj } from '@storybook/react';
import { PropertyGrid } from './property-grid';
import type { Property } from '@/hooks/use-properties';

const mockProperties: Property[] = [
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
        images: ['/placeholder-property.jpg'],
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
        images: ['/placeholder-property.jpg'],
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
        images: ['/placeholder-property.jpg'],
        amenities: ['pool', 'tennis', 'vineyard'],
        description: 'Spacious countryside estate with vineyard.',
        featured: true,
    },
    {
        id: '4',
        title: 'Cozy Beach House',
        city: 'Piriápolis',
        neighborhood: 'Playa Verde',
        price: 350000,
        currency: 'USD',
        bedrooms: 3,
        bathrooms: 2,
        area_m2: 180,
        property_type: 'House',
        images: ['/placeholder-property.jpg'],
        amenities: ['beachfront', 'garden'],
        description: 'Cozy beach house perfect for families.',
        featured: false,
    },
    {
        id: '5',
        title: 'Penthouse with City Views',
        city: 'Montevideo',
        neighborhood: 'Centro',
        price: 650000,
        currency: 'USD',
        bedrooms: 3,
        bathrooms: 3,
        area_m2: 200,
        property_type: 'Penthouse',
        images: ['/placeholder-property.jpg'],
        amenities: ['terrace', 'parking', 'elevator'],
        description: 'Luxurious penthouse with stunning city views.',
        featured: false,
    },
    {
        id: '6',
        title: 'Ranch Style Home',
        city: 'Maldonado',
        neighborhood: 'San Carlos',
        price: 280000,
        currency: 'USD',
        bedrooms: 2,
        bathrooms: 2,
        area_m2: 150,
        property_type: 'House',
        images: ['/placeholder-property.jpg'],
        amenities: ['garden', 'parking'],
        description: 'Charming ranch style home in quiet neighborhood.',
        featured: false,
    },
];

const meta: Meta<typeof PropertyGrid> = {
    title: 'Components/PropertyGrid',
    component: PropertyGrid,
    parameters: {
        layout: 'padded',
    },
    tags: ['autodocs'],
    argTypes: {
        loading: {
            control: 'boolean',
        },
        error: {
            control: 'text',
        },
        onViewDetails: {
            action: 'viewDetails',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        properties: mockProperties,
        loading: false,
        error: null,
    },
};

export const Loading: Story = {
    args: {
        properties: [],
        loading: true,
        error: null,
    },
};

export const Error: Story = {
    args: {
        properties: [],
        loading: false,
        error: 'Failed to load properties. Please try again.',
    },
};

export const Empty: Story = {
    args: {
        properties: [],
        loading: false,
        error: null,
    },
};

export const FewProperties: Story = {
    args: {
        properties: mockProperties.slice(0, 2),
        loading: false,
        error: null,
    },
};

export const ManyProperties: Story = {
    args: {
        properties: [...mockProperties, ...mockProperties, ...mockProperties],
        loading: false,
        error: null,
    },
};
