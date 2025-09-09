-- Production Seed Data for Avent Properties
-- Generated from real-properties-ml.json data
-- Luxury Real Estate Platform for Uruguay targeting Dubai investors

-- ==============================================
-- AGENCIES SEED DATA
-- ==============================================

-- Insert luxury real estate agencies
INSERT INTO agencies (id, name, email, phone, address, created_at, updated_at) VALUES 
  (
    'a1b2c3d4-e5f6-7890-1234-567890abcdef',
    'Cipriani Real Estate Partners',
    'sales@cipriani-estates.uy',
    '+598 42 486 111',
    'Cipriani Resort, Punta del Este, Uruguay',
    NOW(),
    NOW()
  ),
  (
    'b2c3d4e5-f6g7-8901-2345-678901bcdefg',
    'Punta del Este Premium Properties',
    'info@puntapremium.uy',
    '+598 42 486 222',
    'Av. Gorlero 789, Punta del Este, Uruguay',
    NOW(),
    NOW()
  ),
  (
    'c3d4e5f6-g7h8-9012-3456-789012cdefgh',
    'Alexander Collection Real Estate',
    'contact@alexander-collection.uy',
    '+598 42 486 333',
    'La Barra, Punta del Este, Uruguay',
    NOW(),
    NOW()
  ),
  (
    'd4e5f6g7-h8i9-0123-4567-890123defghi',
    'Aquarela Tower Management',
    'ventas@aquarela-tower.uy',
    '+598 42 486 444',
    'Playa Mansa, Punta del Este, Uruguay',
    NOW(),
    NOW()
  );

-- ==============================================
-- PROPERTIES SEED DATA
-- ==============================================

-- Cipriani Resort Residences - Ultra Luxury Properties
INSERT INTO properties (
  id, title, description, price, currency, city, neighborhood, 
  property_type, bedrooms, bathrooms, area_m2, amenities, images, 
  status, agency_id, created_at, updated_at
) VALUES 

-- Property 1: Cipriani Penthouse
(
  'prop-648729003',
  'Cipriani Resort Penthouse - Duplex Oceanfront',
  'Penthouse a estrenar en 2026, en el mayor complejo de lujo en Sudamérica, Cipriani Resort Residences & Casino. Diseño del reconocido arquitecto Rafael Viñoly en colaboración con Cipriani. Desarrollado en 2 plantas con espaciosas áreas con techos altos de 3,4m y vistas a la costa atlántica. Incluye sala de juegos con cine, gimnasio con piscina cubierta, saunas, moderna cocina italiana, 6 suites con vestidores, ascensor privado, y acceso exclusivo a amenidades de 17,000m².',
  16686000,
  'USD',
  'Punta del Este',
  'Cipriani Resort',
  'penthouse',
  6,
  8,
  1620,
  ARRAY[
    'Ocean View', 'Private Pool', 'Home Cinema', 'Private Gym', 'Sauna', 
    'Steam Room', 'Private Elevator', 'Italian Kitchen', 'Smart Home System',
    'Concierge Service', 'Valet Parking', '24/7 Security', 'Spa Access',
    'Resort Pools', 'Golf Simulator', 'Bowling Alley', 'Squash Court',
    'Kids Club', 'Beach Club Access', 'Restaurant Access', 'EV Charging'
  ],
  ARRAY[
    'https://http2.mlstatic.com/D_NQ_NP_803970-MLU86027345796_062025-O.webp',
    'https://http2.mlstatic.com/D_NQ_NP_883979-MLU86027345798_062025-O.webp',
    'https://http2.mlstatic.com/D_NQ_NP_885394-MLU86027345800_062025-O.webp',
    'https://http2.mlstatic.com/D_NQ_NP_773066-MLU86027345802_062025-O.webp',
    'https://http2.mlstatic.com/D_NQ_NP_838554-MLU86027345804_062025-O.webp'
  ],
  'AVAILABLE',
  'a1b2c3d4-e5f6-7890-1234-567890abcdef',
  NOW(),
  NOW()
),

-- Property 2: Cipriani 2-Suite Unit
(
  'prop-708284918',
  'Cipriani Residences - Premium 2-Suite Corner Unit',
  'Departamento en edificio CIPRIANI RESIDENCES TOWER 1 - unidad esquinera tipología 01. Con 3.4 mts de altura piso a techo, ventanas panorámicas de 9m², pisos en madera noble, terminaciones en mármol, aire acondicionado central. Planta de 203m² totales y 160m² internos. Dos dormitorios en suite + toilette con garaje incluido. Entrega programada para Noviembre 2027.',
  1811000,
  'USD',
  'Punta del Este',
  'Cipriani Resort',
  'apartment',
  2,
  3,
  203,
  ARRAY[
    'Ocean View', 'Corner Unit', 'Floor-to-Ceiling Windows', 'Marble Finishes',
    'Hardwood Floors', 'Central AC', 'Parking Garage', 'Resort Amenities',
    'Concierge Service', '24/7 Security', 'Resort Pool Access', 'Spa Access'
  ],
  ARRAY[
    'https://http2.mlstatic.com/D_NQ_NP_826788-MLU81806106612_012025-O.webp',
    'https://http2.mlstatic.com/D_NQ_NP_948356-MLU81806175784_012025-O.webp',
    'https://http2.mlstatic.com/D_NQ_NP_816231-MLU81806219386_012025-O.webp',
    'https://http2.mlstatic.com/D_NQ_NP_725540-MLU81806268850_012025-O.webp'
  ],
  'AVAILABLE',
  'a1b2c3d4-e5f6-7890-1234-567890abcdef',
  NOW(),
  NOW()
),

-- Property 3: Alexander Collection Penthouse
(
  'prop-652601441',
  'Alexander Collection - Exclusive Penthouse Triplex',
  'Unidad única con vista panorámica a toda la costa de Punta del Este, mirando el atardecer en Playa Mansa frente a la isla Gorriti. Penthouse triplex con living comedor integrado, cocina equipada, 3 suites con vestidor, sauna, y piscina privada de uso exclusivo en la azotea con salón de fiestas, parrillero y deck solarium. Incluye 2 garajes y acceso a amenidades de 3000m² con piscinas climatizadas, spa, gimnasio y salon de eventos.',
  4500000,
  'USD',
  'Punta del Este',
  'Playa Mansa',
  'penthouse',
  3,
  4,
  450,
  ARRAY[
    'Panoramic Ocean View', 'Private Rooftop Pool', 'Private BBQ Area',
    'Sunset Views', 'Triplex Layout', 'Sauna', 'Steam Room', '2 Parking Spaces',
    'Resort Amenities', 'Heated Pools', 'Spa Access', 'Gym Access',
    'Event Hall', 'Concierge', 'Garden Areas', 'Double Height Entrance'
  ],
  ARRAY[
    'https://http2.mlstatic.com/D_NQ_NP_662518-MLU90445511208_082025-O.webp',
    'https://http2.mlstatic.com/D_NQ_NP_797557-MLU90445580288_082025-O.webp',
    'https://http2.mlstatic.com/D_NQ_NP_763836-MLU80814050498_122024-O.webp',
    'https://http2.mlstatic.com/D_NQ_NP_616051-MLU80814247072_122024-O.webp'
  ],
  'AVAILABLE',
  'c3d4e5f6-g7h8-9012-3456-789012cdefgh',
  NOW(),
  NOW()
),

-- Property 4: Aquarela Tower Penthouse
(
  'prop-804703384',
  'Aquarela Tower - Exclusive 3-Level Penthouse',
  'Hermoso apartamento penthouse en Torre Aquarela. Desarrollado en 3 niveles con cómodos ambientes. En el nivel de acceso: living y comedor, cocina con comedor diario y dependencia de servicio. En el segundo piso: 3 dormitorios en suite con vestidor. En la planta superior: parrillero propio, deck y piscina privada con acceso independiente desde recepción.',
  2800000,
  'USD',
  'Punta del Este',
  'Playa Mansa',
  'penthouse',
  3,
  4,
  380,
  ARRAY[
    'Ocean View', 'Private Pool', 'Private BBQ', 'Deck Area', '3-Level Layout',
    'En-Suite Bedrooms', 'Walk-in Closets', 'Staff Quarters', 'Independent Access',
    'Premium Finishes', 'Panoramic Views', 'Tower Amenities'
  ],
  ARRAY[
    'https://http2.mlstatic.com/D_NQ_NP_837203-MLU89344596433_082025-O.webp',
    'https://http2.mlstatic.com/D_NQ_NP_819154-MLU89344596447_082025-O.webp',
    'https://http2.mlstatic.com/D_NQ_NP_758190-MLU89344596403_082025-O.webp',
    'https://http2.mlstatic.com/D_NQ_NP_642731-MLU89344596451_082025-O.webp'
  ],
  'AVAILABLE',
  'd4e5f6g7-h8i9-0123-4567-890123defghi',
  NOW(),
  NOW()
),

-- Property 5: La Barra Oceanfront Penthouse
(
  'prop-703134328',
  'La Barra Oceanfront - Premium Penthouse',
  'Espectacular penthouse frente al mar en La Barra, una de las zonas más exclusivas de Punta del Este. Moderno diseño con amplios ventanales, terrazas panorámicas y acceso directo a la playa. Ideal para inversores que buscan propiedades de alta valorización en ubicaciones premium.',
  490000,
  'USD',
  'La Barra',
  'Oceanfront',
  'penthouse',
  2,
  2,
  180,
  ARRAY[
    'Oceanfront', 'Beach Access', 'Panoramic Views', 'Modern Design',
    'Large Windows', 'Terrace', 'Premium Location', 'High Appreciation Potential'
  ],
  ARRAY[
    'https://http2.mlstatic.com/D_NQ_NP_837203-MLU89344596433_082025-O.webp',
    'https://http2.mlstatic.com/D_NQ_NP_819154-MLU89344596447_082025-O.webp',
    'https://http2.mlstatic.com/D_NQ_NP_758190-MLU89344596403_082025-O.webp'
  ],
  'AVAILABLE',
  'b2c3d4e5-f6g7-8901-2345-678901bcdefg',
  NOW(),
  NOW()
),

-- Property 6: Punta del Este Premium Investment Unit
(
  'prop-703822606',
  'Punta del Este Premium - Investment Opportunity',
  'Exclusivo apartamento en torre de categoría en Punta del Este. Excelente oportunidad de inversión en una de las zonas más cotizadas de Uruguay. Ideal para inversores internacionales que buscan diversificar su portafolio en el mercado inmobiliario sudamericano.',
  104500,
  'USD',
  'Punta del Este',
  'Centro',
  'apartment',
  1,
  1,
  65,
  ARRAY[
    'Investment Opportunity', 'Premium Building', 'Central Location',
    'High Rental Yield', 'International Market', 'Modern Finishes'
  ],
  ARRAY[
    'https://http2.mlstatic.com/D_NQ_NP_983592-MLA74385641162_022024-O.jpg',
    'https://http2.mlstatic.com/D_NQ_NP_799205-MLA74508030657_022024-O.jpg',
    'https://http2.mlstatic.com/D_NQ_749692-MLA91352320265_082025-OO.webp'
  ],
  'AVAILABLE',
  'b2c3d4e5-f6g7-8901-2345-678901bcdefg',
  NOW(),
  NOW()
);

-- ==============================================
-- CONTACT REQUESTS SEED DATA (Sample)
-- ==============================================

INSERT INTO contact_requests (
  id, name, email, phone, message, property_id, status, user_id, created_at, updated_at
) VALUES 
  (
    'contact-001',
    'Ahmed Al-Maktoum',
    'ahmed.almaktoum@example.ae',
    '+971 50 123 4567',
    'Interested in the Cipriani penthouse. Would like to schedule a virtual tour and discuss financing options for Dubai-based investors.',
    'prop-648729003',
    'NEW',
    NULL,
    NOW() - INTERVAL '2 days',
    NOW() - INTERVAL '2 days'
  ),
  (
    'contact-002',
    'Sarah Mohamed',
    'sarah.mohamed@example.ae',
    '+971 55 987 6543',
    'Looking for luxury oceanfront properties in Punta del Este. Interested in the Alexander Collection penthouse. Please provide more details about amenities and ownership process.',
    'prop-652601441',
    'NEW',
    NULL,
    NOW() - INTERVAL '1 day',
    NOW() - INTERVAL '1 day'
  );

-- ==============================================
-- PERFORMANCE OPTIMIZATIONS
-- ==============================================

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_properties_city ON properties(city);
CREATE INDEX IF NOT EXISTS idx_properties_price ON properties(price);
CREATE INDEX IF NOT EXISTS idx_properties_property_type ON properties(property_type);
CREATE INDEX IF NOT EXISTS idx_properties_status ON properties(status);
CREATE INDEX IF NOT EXISTS idx_properties_agency_id ON properties(agency_id);
CREATE INDEX IF NOT EXISTS idx_contact_requests_property_id ON contact_requests(property_id);
CREATE INDEX IF NOT EXISTS idx_contact_requests_status ON contact_requests(status);

-- Analyze tables for optimal query planning
ANALYZE agencies;
ANALYZE properties;
ANALYZE contact_requests;

-- ==============================================
-- DATA VALIDATION CHECKS
-- ==============================================

-- Verify agencies were inserted
SELECT 'Agencies created:' as info, COUNT(*) as count FROM agencies;

-- Verify properties were inserted
SELECT 'Properties created:' as info, COUNT(*) as count FROM properties;

-- Show property distribution by city
SELECT 
  'Property distribution:' as info,
  city,
  COUNT(*) as properties,
  AVG(price)::bigint as avg_price_usd
FROM properties 
GROUP BY city 
ORDER BY AVG(price) DESC;

-- Show price ranges
SELECT 
  'Price ranges:' as info,
  CASE 
    WHEN price < 500000 THEN 'Entry Level ($100K-$500K)'
    WHEN price < 2000000 THEN 'Mid Luxury ($500K-$2M)'
    WHEN price < 5000000 THEN 'High Luxury ($2M-$5M)'
    ELSE 'Ultra Luxury ($5M+)'
  END as price_range,
  COUNT(*) as count
FROM properties 
GROUP BY 1 
ORDER BY MIN(price);

-- ==============================================
-- COMPLETION MESSAGE
-- ==============================================

SELECT '✅ Production seed data successfully loaded!' as status;
SELECT '🏖️ Avent Properties database ready for Dubai investors' as message;