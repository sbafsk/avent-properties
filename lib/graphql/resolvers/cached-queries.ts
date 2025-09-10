import { GraphQLError } from 'graphql'
import { Context } from '../context'
import { CachedPropertyRepository } from '../../repositories/cached-property-repository'
import { PropertyNotFoundError, DatabaseError } from '../../errors'
import { performanceMonitor } from '../../monitoring/performance-monitor'

export const cachedQueryResolvers = {
    Query: {
        // Properties with caching
        properties: async (
            _: unknown,
            { filters = {}, pagination = {} }: {
                filters?: {
                    city?: string
                    property_type?: string
                    min_price?: number
                    max_price?: number
                    bedrooms?: number
                    status?: string
                }
                pagination?: { limit?: number; offset?: number }
            },
            { supabase }: Context
        ) => {
            try {
                const repository = new CachedPropertyRepository(supabase)

                const criteria = {
                    filters,
                    limit: Math.min(pagination.limit || 50, 100),
                    offset: pagination.offset || 0,
                    orderBy: 'created_at',
                    orderDirection: 'desc' as const
                }

                const properties = await repository.findMany(criteria)
                return properties
            } catch (error) {
                if (error instanceof DatabaseError) {
                    throw new GraphQLError(`Failed to fetch properties: ${error.message}`)
                }
                throw new GraphQLError('Failed to fetch properties')
            }
        },

        property: async (
            _: unknown,
            { id }: { id: string },
            { supabase }: Context
        ) => {
            try {
                const repository = new CachedPropertyRepository(supabase)
                const property = await repository.findById(id)

                if (!property) {
                    return null
                }

                return property
            } catch (error) {
                if (error instanceof PropertyNotFoundError) {
                    return null
                }
                if (error instanceof DatabaseError) {
                    throw new GraphQLError(`Failed to fetch property: ${error.message}`)
                }
                throw new GraphQLError('Failed to fetch property')
            }
        },

        // Search properties with caching
        searchProperties: async (
            _: unknown,
            { query, filters = {}, pagination = {} }: {
                query: string
                filters?: {
                    city?: string
                    property_type?: string
                    min_price?: number
                    max_price?: number
                    bedrooms?: number
                    status?: string
                }
                pagination?: { limit?: number; offset?: number }
            },
            { supabase }: Context
        ) => {
            try {
                const repository = new CachedPropertyRepository(supabase)

                const criteria = {
                    filters,
                    limit: Math.min(pagination.limit || 20, 50),
                    offset: pagination.offset || 0
                }

                const properties = await repository.search(query, criteria)
                return properties
            } catch (error) {
                if (error instanceof DatabaseError) {
                    throw new GraphQLError(`Failed to search properties: ${error.message}`)
                }
                throw new GraphQLError('Failed to search properties')
            }
        },

        // Agency properties with caching
        agencyProperties: async (
            _: unknown,
            { agencyId }: { agencyId: string },
            { supabase }: Context
        ) => {
            try {
                const repository = new CachedPropertyRepository(supabase)
                const properties = await repository.findByAgency(agencyId)
                return properties
            } catch (error) {
                if (error instanceof DatabaseError) {
                    throw new GraphQLError(`Failed to fetch agency properties: ${error.message}`)
                }
                throw new GraphQLError('Failed to fetch agency properties')
            }
        },

        // Agencies (keeping original implementation for now)
        agencies: async (_: unknown, __: unknown, { supabase }: Context) => {
            const { data, error } = await supabase
                .from('agencies')
                .select(`
          *,
          properties(id, title, price, city, status)
        `)

            if (error) {
                throw new GraphQLError(`Failed to fetch agencies: ${error.message}`)
            }

            return data || []
        },

        agency: async (
            _: unknown,
            { id }: { id: string },
            { supabase }: Context
        ) => {
            const { data, error } = await supabase
                .from('agencies')
                .select(`
          *,
          properties(*)
        `)
                .eq('id', id)
                .single()

            if (error && error.code !== 'PGRST116') {
                throw new GraphQLError(`Failed to fetch agency: ${error.message}`)
            }

            return data
        },

        // Users (keeping original implementation)
        users: async (_: unknown, __: unknown, { supabase, user }: Context) => {
            // Only admins can list all users
            if (!user || user.role !== 'admin') {
                throw new GraphQLError('Unauthorized')
            }

            const { data, error } = await supabase
                .from('users')
                .select('*')

            if (error) {
                throw new GraphQLError(`Failed to fetch users: ${error.message}`)
            }

            return data || []
        },

        user: async (
            _: unknown,
            { id }: { id: string },
            { supabase, user }: Context
        ) => {
            // Users can only access their own data or admins can access any
            if (!user || (user.id !== id && user.role !== 'admin')) {
                throw new GraphQLError('Unauthorized')
            }

            const { data, error } = await supabase
                .from('users')
                .select('*')
                .eq('id', id)
                .single()

            if (error && error.code !== 'PGRST116') {
                throw new GraphQLError(`Failed to fetch user: ${error.message}`)
            }

            return data
        },

        me: async (_: unknown, __: unknown, { supabase, user }: Context) => {
            if (!user) {
                throw new GraphQLError('Not authenticated')
            }

            const { data, error } = await supabase
                .from('users')
                .select('*')
                .eq('id', user.id)
                .single()

            if (error) {
                throw new GraphQLError(`Failed to fetch user profile: ${error.message}`)
            }

            return data
        },

        // Reservations (keeping original implementation for now)
        reservations: async (_: unknown, __: unknown, { supabase, user }: Context) => {
            // Only admins and agents can see all reservations
            if (!user || !['admin', 'agent'].includes(user.role)) {
                throw new GraphQLError('Unauthorized')
            }

            const { data, error } = await supabase
                .from('tour_reservations')
                .select(`
          *,
          user:users(id, name, email),
          property:properties(id, title, city, price)
        `)

            if (error) {
                throw new GraphQLError(`Failed to fetch reservations: ${error.message}`)
            }

            return data || []
        },

        reservation: async (
            _: unknown,
            { id }: { id: string },
            { supabase, user }: Context
        ) => {
            if (!user) {
                throw new GraphQLError('Not authenticated')
            }

            let query = supabase
                .from('tour_reservations')
                .select(`
          *,
          user:users(id, name, email),
          property:properties(id, title, city, price)
        `)
                .eq('id', id)

            // Non-admins can only see their own reservations
            if (user.role !== 'admin') {
                query = query.eq('user_id', user.id)
            }

            const { data, error } = await query.single()

            if (error && error.code !== 'PGRST116') {
                throw new GraphQLError(`Failed to fetch reservation: ${error.message}`)
            }

            return data
        },

        myReservations: async (_: unknown, __: unknown, { supabase, user }: Context) => {
            if (!user) {
                throw new GraphQLError('Not authenticated')
            }

            const { data, error } = await supabase
                .from('tour_reservations')
                .select(`
          *,
          property:properties(id, title, city, price, images)
        `)
                .eq('user_id', user.id)
                .order('scheduled_date', { ascending: true })

            if (error) {
                throw new GraphQLError(`Failed to fetch your reservations: ${error.message}`)
            }

            return data || []
        },

        // Cache statistics (admin only)
        cacheStats: async (_: unknown, __: unknown, { supabase, user }: Context) => {
            if (!user || user.role !== 'admin') {
                throw new GraphQLError('Admin access required')
            }

            try {
                const repository = new CachedPropertyRepository(supabase)
                const stats = await repository.getCacheStats()
                return {
                    ...stats,
                    message: 'Cache statistics retrieved successfully'
                }
                  } catch {
        throw new GraphQLError('Failed to fetch cache statistics')
      }
        },

        // Performance statistics (admin only)
        performanceStats: async (_: unknown, __: unknown, { user }: Context) => {
            if (!user || user.role !== 'admin') {
                throw new GraphQLError('Admin access required')
            }

            try {
                const summary = await performanceMonitor.getPerformanceSummary()
                return {
                    totalOperations: summary.totalOperations,
                    averageResponseTime: summary.averageResponseTime,
                    successRate: summary.successRate,
                              slowOperations: summary.slowOperations.map(op => ({
            operation: op.operation,
            averageDuration: op.averageDuration,
            count: 'count' in op ? op.count : 0,
            successRate: 'successRate' in op ? op.successRate : 100
          })),
          errorProneOperations: summary.errorProneOperations.map(op => ({
            operation: op.operation,
            errorRate: op.errorRate,
            count: 'count' in op ? op.count : 0,
            averageDuration: 'averageDuration' in op ? op.averageDuration : 0
          }))
                }
                  } catch {
        throw new GraphQLError('Failed to fetch performance statistics')
      }
        }
    }
}
