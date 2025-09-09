"use client";

import React, { Suspense, lazy, ComponentType } from 'react';
import { PropertyGridSkeleton } from '@/components/ui/property-grid-skeleton';
import { GlassCard } from '@/components/glass-card';

interface LazyLoadingWrapperProps {
    children: React.ReactNode;
    fallback?: React.ReactNode;
    minHeight?: string;
}

// Default loading fallback
const DefaultFallback = ({ minHeight = "400px" }: { minHeight?: string }) => (
    <div className="flex items-center justify-center" style={{ minHeight }}>
        <GlassCard variant="premium" className="max-w-md mx-auto">
            <div className="p-8 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold mx-auto mb-4"></div>
                <p className="text-luxury text-muted-foreground">Loading...</p>
            </div>
        </GlassCard>
    </div>
);

// Property-specific loading fallback
const PropertyLoadingFallback = () => (
    <div className="pt-24 px-4">
        <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* Property header skeleton */}
                    <div className="h-8 bg-muted rounded animate-pulse"></div>
                    {/* Property gallery skeleton */}
                    <div className="h-64 bg-muted rounded animate-pulse"></div>
                    {/* Property description skeleton */}
                    <div className="space-y-2">
                        <div className="h-4 bg-muted rounded animate-pulse"></div>
                        <div className="h-4 bg-muted rounded animate-pulse w-3/4"></div>
                        <div className="h-4 bg-muted rounded animate-pulse w-1/2"></div>
                    </div>
                </div>
                <div className="lg:col-span-1">
                    {/* Property CTA skeleton */}
                    <div className="h-32 bg-muted rounded animate-pulse"></div>
                </div>
            </div>
        </div>
    </div>
);

// Listings-specific loading fallback
const ListingsLoadingFallback = () => (
    <div className="pt-24 px-4">
        <div className="max-w-7xl mx-auto">
            <div className="h-8 bg-muted rounded animate-pulse mb-8"></div>
            <PropertyGridSkeleton count={6} />
        </div>
    </div>
);

export function LazyLoadingWrapper({
    children,
    fallback,
    minHeight
}: LazyLoadingWrapperProps) {
    return (
        <Suspense fallback={fallback || <DefaultFallback minHeight={minHeight} />}>
            {children}
        </Suspense>
    );
}

// Higher-order component for lazy loading pages
export function withLazyLoading<P extends object>(
    Component: ComponentType<P>,
    fallback?: React.ReactNode
) {
    const LazyComponent = (props: P) => (
        <LazyLoadingWrapper fallback={fallback}>
            <Component {...props} />
        </LazyLoadingWrapper>
    );

    LazyComponent.displayName = `withLazyLoading(${Component.displayName || Component.name})`;

    return LazyComponent;
}

// Pre-configured lazy loading wrappers for common use cases
export const PropertyPageLazyWrapper = ({ children }: { children: React.ReactNode }) => (
    <LazyLoadingWrapper fallback={<PropertyLoadingFallback />}>
        {children}
    </LazyLoadingWrapper>
);

export const ListingsPageLazyWrapper = ({ children }: { children: React.ReactNode }) => (
    <LazyLoadingWrapper fallback={<ListingsLoadingFallback />}>
        {children}
    </LazyLoadingWrapper>
);

// Lazy loading utilities for dynamic imports
export const createLazyComponent = <P extends object>(
    importFunc: () => Promise<{ default: ComponentType<P> }>,
    fallback?: React.ReactNode
) => {
    const LazyComponent = lazy(importFunc);

    return (props: P) => (
        <LazyLoadingWrapper fallback={fallback}>
            <LazyComponent {...props} />
        </LazyLoadingWrapper>
    );
};
