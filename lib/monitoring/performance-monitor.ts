import { CacheManager } from '../redis'

// Performance metrics collection
interface PerformanceMetric {
    operation: string
    duration: number
    success: boolean
    timestamp: Date
    context?: Record<string, unknown>
}

interface OperationStats {
    count: number
    totalDuration: number
    averageDuration: number
    successCount: number
    errorCount: number
    successRate: number
    lastExecuted: Date
}

class PerformanceMonitor {
    private metrics: PerformanceMetric[] = []
    private readonly maxMetrics = 1000 // Keep last 1000 metrics in memory
    private readonly metricsKey = 'performance:metrics'

    /**
     * Record a performance metric
     */
    async recordMetric(
        operation: string,
        duration: number,
        success: boolean,
        context?: Record<string, unknown>
    ): Promise<void> {
        const metric: PerformanceMetric = {
            operation,
            duration,
            success,
            timestamp: new Date(),
            context
        }

        // Add to in-memory collection
        this.metrics.push(metric)

        // Keep only recent metrics in memory
        if (this.metrics.length > this.maxMetrics) {
            this.metrics = this.metrics.slice(-this.maxMetrics)
        }

        // Persist to Redis for longer-term storage
        try {
            const existingMetrics = await CacheManager.get<PerformanceMetric[]>(this.metricsKey) || []
            existingMetrics.push(metric)

            // Keep last 10000 metrics in Redis
            if (existingMetrics.length > 10000) {
                existingMetrics.splice(0, existingMetrics.length - 10000)
            }

            await CacheManager.set(this.metricsKey, existingMetrics, 86400) // 24 hours
        } catch (error) {
            console.error('Failed to persist performance metric:', error)
        }

        // Log slow operations
        if (duration > 1000) { // Log operations taking more than 1 second
            console.warn(`Slow operation detected: ${operation} took ${duration}ms`, {
                success,
                context
            })
        }
    }

    /**
     * Get statistics for a specific operation
     */
    getOperationStats(operation: string, timeWindowMs?: number): OperationStats {
        const cutoffTime = timeWindowMs ? new Date(Date.now() - timeWindowMs) : null

        const relevantMetrics = this.metrics.filter(metric => {
            if (metric.operation !== operation) return false
            if (cutoffTime && metric.timestamp < cutoffTime) return false
            return true
        })

        if (relevantMetrics.length === 0) {
            return {
                count: 0,
                totalDuration: 0,
                averageDuration: 0,
                successCount: 0,
                errorCount: 0,
                successRate: 0,
                lastExecuted: new Date(0)
            }
        }

        const totalDuration = relevantMetrics.reduce((sum, metric) => sum + metric.duration, 0)
        const successCount = relevantMetrics.filter(metric => metric.success).length
        const errorCount = relevantMetrics.length - successCount
        const lastExecuted = relevantMetrics.reduce(
            (latest, metric) => metric.timestamp > latest ? metric.timestamp : latest,
            relevantMetrics[0].timestamp
        )

        return {
            count: relevantMetrics.length,
            totalDuration,
            averageDuration: totalDuration / relevantMetrics.length,
            successCount,
            errorCount,
            successRate: (successCount / relevantMetrics.length) * 100,
            lastExecuted
        }
    }

    /**
     * Get all operation statistics
     */
    getAllOperationStats(timeWindowMs?: number): Record<string, OperationStats> {
        const operations = [...new Set(this.metrics.map(metric => metric.operation))]
        const stats: Record<string, OperationStats> = {}

        for (const operation of operations) {
            stats[operation] = this.getOperationStats(operation, timeWindowMs)
        }

        return stats
    }

    /**
     * Get top slow operations
     */
    getSlowOperations(limit = 10, timeWindowMs?: number): Array<{
        operation: string
        averageDuration: number
        count: number
        successRate: number
    }> {
        const stats = this.getAllOperationStats(timeWindowMs)

        return Object.entries(stats)
            .map(([operation, stat]) => ({
                operation,
                averageDuration: stat.averageDuration,
                count: stat.count,
                successRate: stat.successRate
            }))
            .filter(item => item.count > 0)
            .sort((a, b) => b.averageDuration - a.averageDuration)
            .slice(0, limit)
    }

    /**
     * Get error-prone operations
     */
    getErrorProneOperations(limit = 10, timeWindowMs?: number): Array<{
        operation: string
        errorRate: number
        count: number
        averageDuration: number
    }> {
        const stats = this.getAllOperationStats(timeWindowMs)

        return Object.entries(stats)
            .map(([operation, stat]) => ({
                operation,
                errorRate: 100 - stat.successRate,
                count: stat.count,
                averageDuration: stat.averageDuration
            }))
            .filter(item => item.count > 0 && item.errorRate > 0)
            .sort((a, b) => b.errorRate - a.errorRate)
            .slice(0, limit)
    }

    /**
     * Clear metrics (useful for testing)
     */
    clearMetrics(): void {
        this.metrics = []
    }

    /**
     * Export metrics for external monitoring systems
     */
    exportMetrics(): PerformanceMetric[] {
        return [...this.metrics]
    }

    /**
     * Get performance summary
     */
    async getPerformanceSummary(timeWindowMs = 3600000): Promise<{
        totalOperations: number
        averageResponseTime: number
        successRate: number
        slowOperations: Array<{ operation: string; averageDuration: number }>
        errorProneOperations: Array<{ operation: string; errorRate: number }>
        cacheStats?: unknown
    }> {
        const stats = this.getAllOperationStats(timeWindowMs)
        const allMetrics = Object.values(stats)

        const totalOperations = allMetrics.reduce((sum, stat) => sum + stat.count, 0)
        const totalDuration = allMetrics.reduce((sum, stat) => sum + stat.totalDuration, 0)
        const totalSuccess = allMetrics.reduce((sum, stat) => sum + stat.successCount, 0)

        // Get cache stats if available
        let cacheStats
        try {
            cacheStats = await CacheManager.getStats()
        } catch (error) {
            console.warn('Could not retrieve cache stats:', error)
        }

        return {
            totalOperations,
            averageResponseTime: totalOperations > 0 ? totalDuration / totalOperations : 0,
            successRate: totalOperations > 0 ? (totalSuccess / totalOperations) * 100 : 100,
            slowOperations: this.getSlowOperations(5, timeWindowMs),
            errorProneOperations: this.getErrorProneOperations(5, timeWindowMs),
            cacheStats
        }
    }
}

// Singleton instance
export const performanceMonitor = new PerformanceMonitor()

/**
 * Performance monitoring decorator
 */
export function MonitorPerformance(operationName?: string) {
    return function (_target: unknown, propertyName: string, descriptor: PropertyDescriptor) {
        const method = descriptor.value
        const operation = operationName || `UnknownClass.${propertyName}`

        descriptor.value = async function (...args: unknown[]) {
            const startTime = Date.now()
            let success = true
            let result: unknown
            let error: unknown

            try {
                result = await method.apply(this as unknown, args)
                return result
            } catch (err) {
                success = false
                error = err
                throw err
            } finally {
                const duration = Date.now() - startTime

                // Record the performance metric
                performanceMonitor.recordMetric(
                    operation,
                    duration,
                    success,
                    {
                        args: args.length,
                        error: error instanceof Error ? error.message : String(error),
                        resultType: typeof result
                    }
                ).catch(err => {
                    console.error('Failed to record performance metric:', err)
                })
            }
        }
    }
}

/**
 * Simple function wrapper for monitoring
 */
export async function withPerformanceMonitoring<T>(
    operationName: string,
    operation: () => Promise<T>,
    context?: Record<string, unknown>
): Promise<T> {
    const startTime = Date.now()
    let success = true
    let result: T | undefined
    let error: unknown

    try {
        result = await operation()
        return result
    } catch (err) {
        success = false
        error = err
        throw err
    } finally {
        const duration = Date.now() - startTime

        performanceMonitor.recordMetric(
            operationName,
            duration,
            success,
            {
                ...context,
                error: error instanceof Error ? error.message : String(error),
                resultType: typeof result
            }
        ).catch(err => {
            console.error('Failed to record performance metric:', err)
        })
    }
}

// Export types for external use
export type { PerformanceMetric, OperationStats }
