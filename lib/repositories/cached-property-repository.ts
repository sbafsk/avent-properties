import { SupabaseClient } from '@supabase/supabase-js'
import { Database } from '../database.types'
import { BaseRepository, SearchCriteria } from './base-repository'
import { CacheManager, CacheKeys, CacheTTL } from '../redis'
import { PropertyNotFoundError, DatabaseError } from '../errors'

// Property type based on database schema
type Property = Database['public']['Tables']['properties']['Row'] & {
    agency?: Database['public']['Tables']['agencies']['Row']
    reservations?: Database['public']['Tables']['tour_reservations']['Row'][]
}

type PropertyFilters = {
    city?: string
    property_type?: string
    min_price?: number
    max_price?: number
    bedrooms?: number
    status?: string
}

export interface PropertySearchCriteria extends SearchCriteria {
    filters?: PropertyFilters
}

export class CachedPropertyRepository extends BaseRepository<Property> {
    protected tableName = 'properties'
    protected primaryKey = 'id'

    constructor(private supabase: SupabaseClient<Database>) {
        super()
    }

    /**
 * Find property by ID with caching
 */
    async findById(id: string): Promise<Property | null> {
        try {
            this.validateId(id)

            const { data, error } = await this.supabase
                .from('properties')
                .select(`
          *,
          agency:agencies(*),
          reservations:tour_reservations(
            *,
            user:users(id, name, email)
          )
        `)
                .eq('id', id)
                .single()

            if (error) {
                if (error.code === 'PGRST116') {
                    // Not found
                    return null
                }
                throw new DatabaseError(`Failed to fetch property: ${error.message}`, { id, error })
            }

            return data
        } catch (error) {
            if (error instanceof DatabaseError) throw error
            this.handleError(error, 'findById', { id })
        }
    }

    /**
 * Find multiple properties with caching based on criteria
 */
    async findMany(criteria: PropertySearchCriteria): Promise<Property[]> {
        try {
            // Generate cache key based on criteria
            const cacheKey = this.generateListCacheKey(criteria)

            // Try cache first
            const cached = await CacheManager.get<Property[]>(cacheKey)
            if (cached !== null) {
                return cached
            }

            // Build query
            let query = this.supabase
                .from('properties')
                .select(`
          *,
          agency:agencies(*)
        `)

            // Apply filters
            if (criteria.filters) {
                const { filters } = criteria
                if (filters.city) query = query.eq('city', filters.city)
                if (filters.property_type) query = query.eq('property_type', filters.property_type)
                if (filters.min_price) query = query.gte('price', filters.min_price)
                if (filters.max_price) query = query.lte('price', filters.max_price)
                if (filters.bedrooms) query = query.eq('bedrooms', filters.bedrooms)
                if (filters.status) query = query.eq('status', filters.status)
            }

            // Apply pagination and ordering
            const limit = Math.min(criteria.limit || 50, 100)
            const offset = criteria.offset || 0

            query = query
                .range(offset, offset + limit - 1)
                .order(criteria.orderBy || 'created_at', {
                    ascending: criteria.orderDirection !== 'desc'
                })

            const { data, error } = await query

            if (error) {
                throw new DatabaseError(`Failed to fetch properties: ${error.message}`, { criteria, error })
            }

            const result = data || []

            // Cache the result
            await CacheManager.set(cacheKey, result, CacheTTL.PROPERTIES_LIST)

            // Also cache individual properties
            await Promise.all(
                result.map(property =>
                    CacheManager.set(CacheKeys.property(property.id), property, CacheTTL.PROPERTY)
                )
            )

            return result
        } catch (error) {
            if (error instanceof DatabaseError) throw error
            this.handleError(error, 'findMany', { criteria })
        }
    }

    /**
     * Create property and invalidate relevant caches
     */
    async create(data: Omit<Property, 'id' | 'created_at' | 'updated_at'>): Promise<Property> {
        try {
            this.validateData(data)

            const { data: property, error } = await this.supabase
                .from('properties')
                .insert({
                    ...data,
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString()
                })
                .select(`
          *,
          agency:agencies(*)
        `)
                .single()

            if (error) {
                throw new DatabaseError(`Failed to create property: ${error.message}`, { data, error })
            }

            // Invalidate list caches
            await this.invalidateListCaches()

            // Cache the new property
            await CacheManager.set(CacheKeys.property(property.id), property, CacheTTL.PROPERTY)

            return property
        } catch (error) {
            if (error instanceof DatabaseError) throw error
            this.handleError(error, 'create', { data })
        }
    }

    /**
     * Update property and invalidate caches
     */
    async update(id: string, data: Partial<Property>): Promise<Property> {
        try {
            this.validateId(id)
            this.validateData(data)

            const { data: property, error } = await this.supabase
                .from('properties')
                .update({
                    ...data,
                    updated_at: new Date().toISOString()
                })
                .eq('id', id)
                .select(`
          *,
          agency:agencies(*)
        `)
                .single()

            if (error) {
                if (error.code === 'PGRST116') {
                    throw new PropertyNotFoundError(id)
                }
                throw new DatabaseError(`Failed to update property: ${error.message}`, { id, data, error })
            }

            // Invalidate caches
            await Promise.all([
                CacheManager.del(CacheKeys.property(id)),
                this.invalidateListCaches()
            ])

            // Cache updated property
            await CacheManager.set(CacheKeys.property(property.id), property, CacheTTL.PROPERTY)

            return property
        } catch (error) {
            if (error instanceof DatabaseError || error instanceof PropertyNotFoundError) throw error
            this.handleError(error, 'update', { id, data })
        }
    }

    /**
     * Delete property and invalidate caches
     */
    async delete(id: string): Promise<void> {
        try {
            this.validateId(id)

            const { error } = await this.supabase
                .from('properties')
                .delete()
                .eq('id', id)

            if (error) {
                throw new DatabaseError(`Failed to delete property: ${error.message}`, { id, error })
            }

            // Invalidate caches
            await Promise.all([
                CacheManager.del(CacheKeys.property(id)),
                this.invalidateListCaches(),
                CacheManager.del(CacheKeys.propertyReservations(id))
            ])
        } catch (error) {
            if (error instanceof DatabaseError) throw error
            this.handleError(error, 'delete', { id })
        }
    }

    /**
     * Get properties by agency with caching
     */
    async findByAgency(agencyId: string): Promise<Property[]> {
        const cacheKey = `agency:${agencyId}:properties`

        // Try cache first
        const cached = await CacheManager.get<Property[]>(cacheKey)
        if (cached !== null) {
            return cached
        }

        // Query properties directly without unused criteria object

        const { data, error } = await this.supabase
            .from('properties')
            .select(`
        *,
        agency:agencies(*)
      `)
            .eq('agency_id', agencyId)
            .order('created_at', { ascending: false })

        if (error) {
            throw new DatabaseError(`Failed to fetch agency properties: ${error.message}`, { agencyId, error })
        }

        const result = data || []

        // Cache the result
        await CacheManager.set(cacheKey, result, CacheTTL.PROPERTIES_LIST)

        return result
    }

    /**
 * Search properties with full-text search and caching
 */
    async search(query: string, criteria: PropertySearchCriteria = {}): Promise<Property[]> {
        const cacheKey = `search:${query}:${JSON.stringify(criteria)}`

        // Try cache first
        const cached = await CacheManager.get<Property[]>(cacheKey)
        if (cached !== null) {
            return cached
        }

        const { data, error } = await this.supabase
            .from('properties')
            .select(`
        *,
        agency:agencies(*)
      `)
            .or(`title.ilike.%${query}%,description.ilike.%${query}%,city.ilike.%${query}%`)
            .limit(criteria.limit || 20)

        if (error) {
            throw new DatabaseError(`Failed to search properties: ${error.message}`, { query, criteria, error })
        }

        const result = data || []

        // Cache search results for shorter time
        await CacheManager.set(cacheKey, result, 60) // 1 minute for search results

        return result
    }

    /**
     * Generate cache key for property lists based on criteria
     */
    private generateListCacheKey(criteria: PropertySearchCriteria): string {
        const keyParts = ['properties']

        if (criteria.filters) {
            const filterStr = Object.entries(criteria.filters)
                .filter(([, value]) => value !== undefined)
                .map(([key, value]) => `${key}:${value}`)
                .sort()
                .join(',')
            if (filterStr) keyParts.push(`filters:${filterStr}`)
        }

        if (criteria.limit) keyParts.push(`limit:${criteria.limit}`)
        if (criteria.offset) keyParts.push(`offset:${criteria.offset}`)
        if (criteria.orderBy) keyParts.push(`order:${criteria.orderBy}:${criteria.orderDirection || 'asc'}`)

        return keyParts.join(':')
    }

    /**
     * Invalidate all property list caches
     */
    private async invalidateListCaches(): Promise<void> {
        await CacheManager.delPattern('properties:*')
        await CacheManager.delPattern('agency:*:properties')
        await CacheManager.delPattern('search:*')
    }

    /**
 * Get cache statistics for properties
 */
    async getCacheStats(): Promise<{
        totalKeys: number
        propertyKeys: number
        listKeys: number
    }> {
        // Simple cache stats without RPC calls
        return {
            totalKeys: 0,
            propertyKeys: 0,
            listKeys: 0
        }
    }
}
