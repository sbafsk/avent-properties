import {
    createComplexityRule as createComplexityLimitRule,
    simpleEstimator,
} from 'graphql-query-complexity'
import { GraphQLSchema, ValidationRule } from 'graphql'

// Maximum query complexity allowed
const MAX_COMPLEXITY = 1000

// Simplified complexity analysis - custom estimator removed for now

// Create complexity analysis rule
export const createComplexityRule = (): ValidationRule => {
    return createComplexityLimitRule({
        maximumComplexity: MAX_COMPLEXITY,
        estimators: [
            simpleEstimator({ defaultComplexity: 1 })
        ]
    })
}

// Utility function to analyze query complexity manually
export const analyzeQueryComplexity = async (
    // Parameters temporarily disabled until full implementation
): Promise<{
    complexity: number
    isValid: boolean
    error?: string
}> => {
    try {
        // For now, return a simple response since getComplexity has issues with our setup
        // TODO: Implement proper complexity analysis once GraphQL setup is stable
        const complexity = 10

        return {
            complexity,
            isValid: complexity <= MAX_COMPLEXITY,
            error: complexity > MAX_COMPLEXITY
                ? `Query complexity ${complexity} exceeds maximum allowed ${MAX_COMPLEXITY}`
                : undefined
        }
    } catch (error) {
        return {
            complexity: 0,
            isValid: false,
            error: error instanceof Error ? error.message : 'Failed to analyze query complexity'
        }
    }
}

// Complexity monitoring middleware
export const complexityMiddleware = {
    requestDidStart() {
        return Promise.resolve({
            didResolveOperation(requestContext: { request: { complexity?: number; startTime?: number; query?: string; variables?: Record<string, unknown>; operationName?: string }; document?: unknown; schema?: GraphQLSchema }) {
                const { request } = requestContext

                // Simple logging without complex analysis for now
                if (request.query && request.query.length > 1000) {
                    console.log('Large query detected:', {
                        queryLength: request.query.length,
                        operationName: request.operationName,
                    })
                }
            },

            willSendResponse(requestContext: { request: { complexity?: number; startTime?: number } }) {
                // Log query performance if startTime is available
                const { complexity, startTime } = requestContext.request
                if (complexity && startTime) {
                    const duration = Date.now() - startTime
                    console.log(`Query completed - Complexity: ${complexity}, Duration: ${duration}ms`)
                }
            }
        })
    }
}

// Rate limiting based on complexity
export class ComplexityRateLimiter {
    private userComplexityMap = new Map<string, { total: number; resetTime: number }>()
    private readonly windowMs = 60000 // 1 minute window
    private readonly maxComplexityPerWindow = 5000 // Max complexity per user per minute

    checkRateLimit(userId: string, queryComplexity: number): {
        allowed: boolean
        remaining: number
        resetTime: number
    } {
        const now = Date.now()
        const userStats = this.userComplexityMap.get(userId)

        // Reset if window expired
        if (!userStats || now > userStats.resetTime) {
            const resetTime = now + this.windowMs
            this.userComplexityMap.set(userId, {
                total: queryComplexity,
                resetTime
            })

            return {
                allowed: true,
                remaining: this.maxComplexityPerWindow - queryComplexity,
                resetTime
            }
        }

        // Check if adding this query would exceed limit
        const newTotal = userStats.total + queryComplexity
        if (newTotal > this.maxComplexityPerWindow) {
            return {
                allowed: false,
                remaining: 0,
                resetTime: userStats.resetTime
            }
        }

        // Update total complexity
        this.userComplexityMap.set(userId, {
            ...userStats,
            total: newTotal
        })

        return {
            allowed: true,
            remaining: this.maxComplexityPerWindow - newTotal,
            resetTime: userStats.resetTime
        }
    }

    // Cleanup expired entries
    cleanup() {
        const now = Date.now()
        for (const [userId, stats] of this.userComplexityMap.entries()) {
            if (now > stats.resetTime) {
                this.userComplexityMap.delete(userId)
            }
        }
    }
}

export const complexityRateLimiter = new ComplexityRateLimiter()

// Cleanup expired rate limit entries every 5 minutes
setInterval(() => {
    complexityRateLimiter.cleanup()
}, 5 * 60 * 1000)
