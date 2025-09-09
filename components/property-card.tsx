import React from "react";
import { PropertyCard as PropertyCardCompound, type PropertyData } from "./property-card-compound";

interface PropertyCardProps {
  id: string;
  title: string;
  city: string;
  neighborhood?: string;
  price: number;
  currency: string;
  bedrooms?: number;
  bathrooms?: number;
  area_m2?: number;
  imageUrl: string;
  featured?: boolean;
  property_type: string;
  className?: string;
  onViewDetails?: (id: string) => void;
}

/**
 * PropertyCard Component - Now using Compound Components Pattern
 * 
 * This component maintains backward compatibility while internally using
 * the new compound components pattern for better flexibility and maintainability.
 * 
 * @deprecated Consider using PropertyCard compound components directly for more flexibility
 */
const PropertyCardRoot = ({
  id,
  title,
  city,
  neighborhood,
  price,
  currency,
  bedrooms,
  bathrooms,
  area_m2,
  imageUrl,
  featured = false,
  property_type,
  className,
  onViewDetails,
}: PropertyCardProps) => {
  // Convert props to PropertyData format
  const property: PropertyData = {
    id,
    title,
    city,
    neighborhood,
    price,
    currency,
    bedrooms,
    bathrooms,
    area_m2,
    imageUrl,
    featured,
    property_type,
  };

  return (
    <PropertyCardCompound
      property={property}
      className={className}
      onViewDetails={onViewDetails}
    >
      <PropertyCardCompound.ImageContainer>
        <PropertyCardCompound.Image />
        <PropertyCardCompound.Badges />
        <PropertyCardCompound.Favorite />
      </PropertyCardCompound.ImageContainer>

      <PropertyCardCompound.Content>
        <PropertyCardCompound.Header />
        <PropertyCardCompound.Specs />
        <PropertyCardCompound.Price />
        <PropertyCardCompound.Actions />
      </PropertyCardCompound.Content>
    </PropertyCardCompound>
  );
};

// Optimize with React.memo to prevent unnecessary re-renders
export const PropertyCard = React.memo(PropertyCardRoot);
