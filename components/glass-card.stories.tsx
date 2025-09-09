import type { Meta, StoryObj } from '@storybook/react';
import { GlassCard } from './glass-card';

const meta: Meta<typeof GlassCard> = {
    title: 'Components/GlassCard',
    component: GlassCard,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['default', 'premium', 'luxury'],
        },
        children: {
            control: 'text',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: 'Default Glass Card',
        variant: 'default',
    },
};

export const Premium: Story = {
    args: {
        children: 'Premium Glass Card',
        variant: 'premium',
    },
};

export const Luxury: Story = {
    args: {
        children: 'Luxury Glass Card',
        variant: 'luxury',
    },
};

export const WithContent: Story = {
    args: {
        variant: 'premium',
        children: (
            <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Property Details</h3>
                <p className="text-muted-foreground mb-4">
                    This is a beautiful property with stunning views and modern amenities.
                </p>
                <button className="bg-gold text-gold-foreground px-4 py-2 rounded-lg hover:bg-gold/90 transition-colors">
                    View Details
                </button>
            </div>
        ),
    },
};

export const Loading: Story = {
    args: {
        variant: 'default',
        children: (
            <div className="p-6">
                <div className="animate-pulse">
                    <div className="h-4 bg-muted rounded mb-2"></div>
                    <div className="h-4 bg-muted rounded w-3/4 mb-4"></div>
                    <div className="h-8 bg-muted rounded w-1/2"></div>
                </div>
            </div>
        ),
    },
};
