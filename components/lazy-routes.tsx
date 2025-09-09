"use client";

import { lazy } from 'react';
import { createLazyComponent } from './lazy-loading-wrapper';

// Lazy load heavy components that are not immediately needed
export const LazyTourWizard = createLazyComponent(
    () => import('@/components/tour-wizard'),
    <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold"></div>
    </div>
);

export const LazyPropertyGallery = createLazyComponent(
    () => import('@/components/property-gallery'),
    <div className="h-64 bg-muted rounded animate-pulse"></div>
);

export const LazyPropertySpecs = createLazyComponent(
    () => import('@/components/property-specs'),
    <div className="space-y-4">
        <div className="h-4 bg-muted rounded animate-pulse"></div>
        <div className="h-4 bg-muted rounded animate-pulse w-3/4"></div>
        <div className="h-4 bg-muted rounded animate-pulse w-1/2"></div>
    </div>
);

export const LazyPropertyCTA = createLazyComponent(
    () => import('@/components/property-cta'),
    <div className="h-32 bg-muted rounded animate-pulse"></div>
);

export const LazyListingsFilters = createLazyComponent(
    () => import('@/components/sections/listings-filters'),
    <div className="w-64 h-96 bg-muted rounded animate-pulse"></div>
);

export const LazyListingsResults = createLazyComponent(
    () => import('@/components/sections/listings-results'),
    <div className="space-y-4">
        <div className="h-8 bg-muted rounded animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-64 bg-muted rounded animate-pulse"></div>
            ))}
        </div>
    </div>
);

// Lazy load dashboard components
export const LazyDashboardOverview = createLazyComponent(
    () => import('@/components/dashboard/overview'),
    <div className="space-y-6">
        <div className="h-8 bg-muted rounded animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-24 bg-muted rounded animate-pulse"></div>
            ))}
        </div>
    </div>
);

export const LazyReservationList = createLazyComponent(
    () => import('@/components/reservation-list'),
    <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-20 bg-muted rounded animate-pulse"></div>
        ))}
    </div>
);

// Lazy load admin components
export const LazyAdminPanel = createLazyComponent(
    () => import('@/components/admin/admin-panel'),
    <div className="space-y-6">
        <div className="h-8 bg-muted rounded animate-pulse"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-64 bg-muted rounded animate-pulse"></div>
            <div className="h-64 bg-muted rounded animate-pulse"></div>
        </div>
    </div>
);

// Lazy load agency components
export const LazyAgencyDashboard = createLazyComponent(
    () => import('@/components/agency/agency-dashboard'),
    <div className="space-y-6">
        <div className="h-8 bg-muted rounded animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-48 bg-muted rounded animate-pulse"></div>
            <div className="h-48 bg-muted rounded animate-pulse"></div>
        </div>
    </div>
);
