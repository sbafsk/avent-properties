import type { Meta, StoryObj } from '@storybook/react';
import { PropertyCard } from './property-card';

const meta: Meta<typeof PropertyCard> = {
    title: 'Components/PropertyCard',
    component: PropertyCard,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        featured: {
            control: 'boolean',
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
        imageUrl: '/placeholder-property.jpg',
        featured: false,
    },
};

export const Featured: Story = {
    args: {
        ...Default.args,
        featured: true,
    },
};

export const Apartment: Story = {
    args: {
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
        imageUrl: '/placeholder-property.jpg',
        featured: false,
    },
};

export const Estate: Story = {
    args: {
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
        imageUrl: '/placeholder-property.jpg',
        featured: true,
    },
};

export const WithoutNeighborhood: Story = {
    args: {
        ...Default.args,
        neighborhood: undefined,
    },
};

export const MinimalInfo: Story = {
    args: {
        id: '4',
        title: 'Basic Property',
        city: 'Maldonado',
        price: 200000,
        currency: 'USD',
        property_type: 'House',
        imageUrl: '/placeholder-property.jpg',
    },
};
