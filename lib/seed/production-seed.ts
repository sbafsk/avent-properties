/**
 * Production Seed Data Loader for Avent Properties
 * Loads curated luxury properties from real ML data for Dubai investors
 */

import { createClient } from '@supabase/supabase-js'
import { Database } from '../database.types'

type SupabaseClient = ReturnType<typeof createClient<Database>>

interface SeedAgency {
  id: string
  name: string
  email: string
  phone: string
  address: string
}

interface SeedProperty {
  id: string
  title: string
  description: string
  price: number
  currency: string
  city: string
  neighborhood: string | null
  propertyType: string
  bedrooms: number
  bathrooms: number
  areaM2: number
  amenities: string[]
  images: string[]
  status: string
  agencyId: string
}

interface SeedContactRequest {
  id: string
  name: string
  email: string
  phone: string
  message: string
  propertyId: string
  status: string
}

/**
 * Luxury real estate agencies for Uruguay coastal properties
 */
const SEED_AGENCIES: SeedAgency[] = [
  {
    id: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
    name: 'Cipriani Real Estate Partners',
    email: 'sales@cipriani-estates.uy',
    phone: '+598 42 486 111',
    address: 'Cipriani Resort, Punta del Este, Uruguay'
  },
  {
    id: 'b2c3d4e5-f6g7-8901-2345-678901bcdefg',
    name: 'Punta del Este Premium Properties',
    email: 'info@puntapremium.uy',
    phone: '+598 42 486 222',
    address: 'Av. Gorlero 789, Punta del Este, Uruguay'
  },
  {
    id: 'c3d4e5f6-g7h8-9012-3456-789012cdefgh',
    name: 'Alexander Collection Real Estate',
    email: 'contact@alexander-collection.uy',
    phone: '+598 42 486 333',
    address: 'La Barra, Punta del Este, Uruguay'
  },
  {
    id: 'd4e5f6g7-h8i9-0123-4567-890123defghi',
    name: 'Aquarela Tower Management',
    email: 'ventas@aquarela-tower.uy',
    phone: '+598 42 486 444',
    address: 'Playa Mansa, Punta del Este, Uruguay'
  }
]

/**
 * Curated luxury properties from ML data, enhanced for Dubai investors
 */
const SEED_PROPERTIES: SeedProperty[] = [
  {
    id: 'prop-648729003',
    title: 'Cipriani Resort Penthouse - Duplex Oceanfront',
    description: 'Penthouse a estrenar en 2026, en el mayor complejo de lujo en Sudamérica, Cipriani Resort Residences & Casino. Diseño del reconocido arquitecto Rafael Viñoly en colaboración con Cipriani. Desarrollado en 2 plantas con espaciosas áreas con techos altos de 3,4m y vistas a la costa atlántica. Incluye sala de juegos con cine, gimnasio con piscina cubierta, saunas, moderna cocina italiana, 6 suites con vestidores, ascensor privado, y acceso exclusivo a amenidades de 17,000m².',
    price: 16686000,
    currency: 'USD',
    city: 'Punta del Este',
    neighborhood: 'Cipriani Resort',
    propertyType: 'penthouse',
    bedrooms: 6,
    bathrooms: 8,
    areaM2: 1620,
    amenities: [
      'Ocean View', 'Private Pool', 'Home Cinema', 'Private Gym', 'Sauna',
      'Steam Room', 'Private Elevator', 'Italian Kitchen', 'Smart Home System',
      'Concierge Service', 'Valet Parking', '24/7 Security', 'Spa Access',
      'Resort Pools', 'Golf Simulator', 'Bowling Alley', 'Squash Court',
      'Kids Club', 'Beach Club Access', 'Restaurant Access', 'EV Charging'
    ],
    images: [
      'https://http2.mlstatic.com/D_NQ_NP_803970-MLU86027345796_062025-O.webp',
      'https://http2.mlstatic.com/D_NQ_NP_883979-MLU86027345798_062025-O.webp',
      'https://http2.mlstatic.com/D_NQ_NP_885394-MLU86027345800_062025-O.webp',
      'https://http2.mlstatic.com/D_NQ_NP_773066-MLU86027345802_062025-O.webp',
      'https://http2.mlstatic.com/D_NQ_NP_838554-MLU86027345804_062025-O.webp'
    ],
    status: 'AVAILABLE',
    agencyId: 'a1b2c3d4-e5f6-7890-1234-567890abcdef'
  },
  {
    id: 'prop-708284918',
    title: 'Cipriani Residences - Premium 2-Suite Corner Unit',
    description: 'Departamento en edificio CIPRIANI RESIDENCES TOWER 1 - unidad esquinera tipología 01. Con 3.4 mts de altura piso a techo, ventanas panorámicas de 9m², pisos en madera noble, terminaciones en mármol, aire acondicionado central. Planta de 203m² totales y 160m² internos. Dos dormitorios en suite + toilette con garaje incluido. Entrega programada para Noviembre 2027.',
    price: 1811000,
    currency: 'USD',
    city: 'Punta del Este',
    neighborhood: 'Cipriani Resort',
    propertyType: 'apartment',
    bedrooms: 2,
    bathrooms: 3,
    areaM2: 203,
    amenities: [
      'Ocean View', 'Corner Unit', 'Floor-to-Ceiling Windows', 'Marble Finishes',
      'Hardwood Floors', 'Central AC', 'Parking Garage', 'Resort Amenities',
      'Concierge Service', '24/7 Security', 'Resort Pool Access', 'Spa Access'
    ],
    images: [
      'https://http2.mlstatic.com/D_NQ_NP_826788-MLU81806106612_012025-O.webp',
      'https://http2.mlstatic.com/D_NQ_NP_948356-MLU81806175784_012025-O.webp',
      'https://http2.mlstatic.com/D_NQ_NP_816231-MLU81806219386_012025-O.webp',
      'https://http2.mlstatic.com/D_NQ_NP_725540-MLU81806268850_012025-O.webp'
    ],
    status: 'AVAILABLE',
    agencyId: 'a1b2c3d4-e5f6-7890-1234-567890abcdef'
  },
  {
    id: 'prop-652601441',
    title: 'Alexander Collection - Exclusive Penthouse Triplex',
    description: 'Unidad única con vista panorámica a toda la costa de Punta del Este, mirando el atardecer en Playa Mansa frente a la isla Gorriti. Penthouse triplex con living comedor integrado, cocina equipada, 3 suites con vestidor, sauna, y piscina privada de uso exclusivo en la azotea con salón de fiestas, parrillero y deck solarium. Incluye 2 garajes y acceso a amenidades de 3000m² con piscinas climatizadas, spa, gimnasio y salon de eventos.',
    price: 4500000,
    currency: 'USD',
    city: 'Punta del Este',
    neighborhood: 'Playa Mansa',
    propertyType: 'penthouse',
    bedrooms: 3,
    bathrooms: 4,
    areaM2: 450,
    amenities: [
      'Panoramic Ocean View', 'Private Rooftop Pool', 'Private BBQ Area',
      'Sunset Views', 'Triplex Layout', 'Sauna', 'Steam Room', '2 Parking Spaces',
      'Resort Amenities', 'Heated Pools', 'Spa Access', 'Gym Access',
      'Event Hall', 'Concierge', 'Garden Areas', 'Double Height Entrance'
    ],
    images: [
      'https://http2.mlstatic.com/D_NQ_NP_662518-MLU90445511208_082025-O.webp',
      'https://http2.mlstatic.com/D_NQ_NP_797557-MLU90445580288_082025-O.webp',
      'https://http2.mlstatic.com/D_NQ_NP_763836-MLU80814050498_122024-O.webp',
      'https://http2.mlstatic.com/D_NQ_NP_616051-MLU80814247072_122024-O.webp'
    ],
    status: 'AVAILABLE',
    agencyId: 'c3d4e5f6-g7h8-9012-3456-789012cdefgh'
  },
  {
    id: 'prop-804703384',
    title: 'Aquarela Tower - Exclusive 3-Level Penthouse',
    description: 'Hermoso apartamento penthouse en Torre Aquarela. Desarrollado en 3 niveles con cómodos ambientes. En el nivel de acceso: living y comedor, cocina con comedor diario y dependencia de servicio. En el segundo piso: 3 dormitorios en suite con vestidor. En la planta superior: parrillero propio, deck y piscina privada con acceso independiente desde recepción.',
    price: 2800000,
    currency: 'USD',
    city: 'Punta del Este',
    neighborhood: 'Playa Mansa',
    propertyType: 'penthouse',
    bedrooms: 3,
    bathrooms: 4,
    areaM2: 380,
    amenities: [
      'Ocean View', 'Private Pool', 'Private BBQ', 'Deck Area', '3-Level Layout',
      'En-Suite Bedrooms', 'Walk-in Closets', 'Staff Quarters', 'Independent Access',
      'Premium Finishes', 'Panoramic Views', 'Tower Amenities'
    ],
    images: [
      'https://http2.mlstatic.com/D_NQ_NP_837203-MLU89344596433_082025-O.webp',
      'https://http2.mlstatic.com/D_NQ_NP_819154-MLU89344596447_082025-O.webp',
      'https://http2.mlstatic.com/D_NQ_NP_758190-MLU89344596403_082025-O.webp',
      'https://http2.mlstatic.com/D_NQ_NP_642731-MLU89344596451_082025-O.webp'
    ],
    status: 'AVAILABLE',
    agencyId: 'd4e5f6g7-h8i9-0123-4567-890123defghi'
  },
  {
    id: 'prop-703134328',
    title: 'La Barra Oceanfront - Premium Penthouse',
    description: 'Espectacular penthouse frente al mar en La Barra, una de las zonas más exclusivas de Punta del Este. Moderno diseño con amplios ventanales, terrazas panorámicas y acceso directo a la playa. Ideal para inversores que buscan propiedades de alta valorización en ubicaciones premium.',
    price: 490000,
    currency: 'USD',
    city: 'La Barra',
    neighborhood: 'Oceanfront',
    propertyType: 'penthouse',
    bedrooms: 2,
    bathrooms: 2,
    areaM2: 180,
    amenities: [
      'Oceanfront', 'Beach Access', 'Panoramic Views', 'Modern Design',
      'Large Windows', 'Terrace', 'Premium Location', 'High Appreciation Potential'
    ],
    images: [
      'https://http2.mlstatic.com/D_NQ_NP_837203-MLU89344596433_082025-O.webp',
      'https://http2.mlstatic.com/D_NQ_NP_819154-MLU89344596447_082025-O.webp',
      'https://http2.mlstatic.com/D_NQ_NP_758190-MLU89344596403_082025-O.webp'
    ],
    status: 'AVAILABLE',
    agencyId: 'b2c3d4e5-f6g7-8901-2345-678901bcdefg'
  },
  {
    id: 'prop-703822606',
    title: 'Punta del Este Premium - Investment Opportunity',
    description: 'Exclusivo apartamento en torre de categoría en Punta del Este. Excelente oportunidad de inversión en una de las zonas más cotizadas de Uruguay. Ideal para inversores internacionales que buscan diversificar su portafolio en el mercado inmobiliario sudamericano.',
    price: 104500,
    currency: 'USD',
    city: 'Punta del Este',
    neighborhood: 'Centro',
    propertyType: 'apartment',
    bedrooms: 1,
    bathrooms: 1,
    areaM2: 65,
    amenities: [
      'Investment Opportunity', 'Premium Building', 'Central Location',
      'High Rental Yield', 'International Market', 'Modern Finishes'
    ],
    images: [
      'https://http2.mlstatic.com/D_NQ_NP_983592-MLA74385641162_022024-O.jpg',
      'https://http2.mlstatic.com/D_NQ_NP_799205-MLA74508030657_022024-O.jpg',
      'https://http2.mlstatic.com/D_NQ_749692-MLA91352320265_082025-OO.webp'
    ],
    status: 'AVAILABLE',
    agencyId: 'b2c3d4e5-f6g7-8901-2345-678901bcdefg'
  }
]

/**
 * Sample contact requests from Dubai investors
 */
const SEED_CONTACT_REQUESTS: SeedContactRequest[] = [
  {
    id: 'contact-001',
    name: 'Ahmed Al-Maktoum',
    email: 'ahmed.almaktoum@example.ae',
    phone: '+971 50 123 4567',
    message: 'Interested in the Cipriani penthouse. Would like to schedule a virtual tour and discuss financing options for Dubai-based investors.',
    propertyId: 'prop-648729003',
    status: 'NEW'
  },
  {
    id: 'contact-002',
    name: 'Sarah Mohamed',
    email: 'sarah.mohamed@example.ae',
    phone: '+971 55 987 6543',
    message: 'Looking for luxury oceanfront properties in Punta del Este. Interested in the Alexander Collection penthouse. Please provide more details about amenities and ownership process.',
    propertyId: 'prop-652601441',
    status: 'NEW'
  }
]

/**
 * Seed data loader class following SOLID principles
 */
export class ProductionSeedLoader {
  private supabase: SupabaseClient

  constructor(supabase: SupabaseClient) {
    this.supabase = supabase
  }

  /**
   * Load all production seed data
   */
  async loadAll(): Promise<void> {
    console.log('🏖️ Loading Avent Properties production seed data...')

    try {
      await this.loadAgencies()
      await this.loadProperties()
      await this.loadContactRequests()

      console.log('✅ Production seed data successfully loaded!')
      await this.printSummary()
    } catch (error) {
      console.error('❌ Failed to load seed data:', error)
      throw error
    }
  }

  /**
   * Load luxury real estate agencies
   */
  private async loadAgencies(): Promise<void> {
    console.log('📋 Loading agencies...')

    const { error } = await this.supabase
      .from('agencies')
      .upsert(
        SEED_AGENCIES.map(agency => ({
          id: agency.id,
          name: agency.name,
          email: agency.email,
          phone: agency.phone,
          address: agency.address,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })),
        { onConflict: 'id', ignoreDuplicates: false }
      )

    if (error) {
      throw new Error(`Failed to load agencies: ${error.message}`)
    }

    console.log(`✓ Loaded ${SEED_AGENCIES.length} agencies`)
  }

  /**
   * Load curated luxury properties
   */
  private async loadProperties(): Promise<void> {
    console.log('🏠 Loading properties...')

    const { error } = await this.supabase
      .from('properties')
      .upsert(
        SEED_PROPERTIES.map(property => ({
          id: property.id,
          title: property.title,
          description: property.description,
          price: property.price,
          currency: property.currency,
          city: property.city,
          neighborhood: property.neighborhood,
          property_type: property.propertyType,
          bedrooms: property.bedrooms,
          bathrooms: property.bathrooms,
          area_m2: property.areaM2,
          amenities: property.amenities,
          images: property.images,
          status: property.status,
          agency_id: property.agencyId,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })),
        { onConflict: 'id', ignoreDuplicates: false }
      )

    if (error) {
      throw new Error(`Failed to load properties: ${error.message}`)
    }

    console.log(`✓ Loaded ${SEED_PROPERTIES.length} properties`)
  }

  /**
   * Load sample contact requests
   */
  private async loadContactRequests(): Promise<void> {
    console.log('📞 Loading contact requests...')

    const { error } = await this.supabase
      .from('contact_requests')
      .upsert(
        SEED_CONTACT_REQUESTS.map(contact => ({
          id: contact.id,
          name: contact.name,
          email: contact.email,
          phone: contact.phone,
          message: contact.message,
          property_id: contact.propertyId,
          status: contact.status,
          user_id: null,
          created_at: new Date(Date.now() - Math.random() * 2 * 24 * 60 * 60 * 1000).toISOString(),
          updated_at: new Date(Date.now() - Math.random() * 2 * 24 * 60 * 60 * 1000).toISOString()
        })),
        { onConflict: 'id', ignoreDuplicates: false }
      )

    if (error) {
      throw new Error(`Failed to load contact requests: ${error.message}`)
    }

    console.log(`✓ Loaded ${SEED_CONTACT_REQUESTS.length} contact requests`)
  }

  /**
   * Print summary of loaded data
   */
  private async printSummary(): Promise<void> {
    console.log('\n📊 Production Data Summary:')
    console.log('================================')

    // Properties by city
    const { data: cityCounts } = await this.supabase
      .from('properties')
      .select('city')
      .then(({ data, error }) => {
        if (error) throw error
        const counts = data?.reduce((acc: Record<string, number>, prop) => {
          acc[prop.city] = (acc[prop.city] || 0) + 1
          return acc
        }, {}) || {}
        return { data: counts }
      })

    if (cityCounts) {
      Object.entries(cityCounts).forEach(([city, count]) => {
        console.log(`🏙️ ${city}: ${count} properties`)
      })
    }

    // Price ranges
    const { data: properties } = await this.supabase
      .from('properties')
      .select('price')

    if (properties) {
      const priceRanges = properties.reduce((acc: Record<string, number>, prop) => {
        const price = prop.price
        let range: string

        if (price < 500000) {
          range = 'Entry Level ($100K-$500K)'
        } else if (price < 2000000) {
          range = 'Mid Luxury ($500K-$2M)'
        } else if (price < 5000000) {
          range = 'High Luxury ($2M-$5M)'
        } else {
          range = 'Ultra Luxury ($5M+)'
        }

        acc[range] = (acc[range] || 0) + 1
        return acc
      }, {})

      console.log('\n💰 Price Distribution:')
      Object.entries(priceRanges).forEach(([range, count]) => {
        console.log(`${range}: ${count} properties`)
      })
    }

    console.log('\n🎯 Database ready for Dubai investors!')
  }

  /**
   * Clean all seed data (for development)
   */
  async clean(): Promise<void> {
    console.log('🧹 Cleaning seed data...')

    // Delete in reverse dependency order
    await this.supabase.from('contact_requests').delete().neq('id', 'impossible-id')
    await this.supabase.from('properties').delete().neq('id', 'impossible-id')
    await this.supabase.from('agencies').delete().neq('id', 'impossible-id')

    console.log('✓ Seed data cleaned')
  }
}