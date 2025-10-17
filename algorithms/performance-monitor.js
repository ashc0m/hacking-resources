/**
 * Performance Monitoring and Analytics System
 * Comprehensive monitoring for algorithm performance, energy usage, and system metrics
 */

const os = require('os');
const { performance } = require('perf_hooks');

class PerformanceMonitor {
    constructor() {
        this.metrics = {
            algorithm: {
                executions: 0,
                totalTime: 0,
                averageTime: 0,
                minTime: Infinity,
                maxTime: 0,
                successRate: 0,
                errors: 0
            },
            energy: {
                totalConsumed: 0,
                averageConsumption: 0,
                peakConsumption: 0,
                efficiency: 0,
                recoveryRate: 0
            },
            system: {
                cpuUsage: 0,
                memoryUsage: 0,
                memoryTotal: 0,
                memoryFree: 0,
                uptime: 0,
                loadAverage: []
            },
            api: {
                requests: 0,
                responses: 0,
                errors: 0,
                averageResponseTime: 0,
                throughput: 0
            }
        };

        this.history = {
            algorithm: [],
            energy: [],
            system: [],
            api: []
        };

        this.alerts = [];
        this.thresholds = {
            cpu: 80,
            memory: 85,
            responseTime: 5000,
            errorRate: 5,
            energyLevel: 20
        };

        this.startTime = Date.now();
        this.isMonitoring = false;
        this.monitoringInterval = null;
        
        this.initializeMonitoring();
    }

    /**
     * Initialize performance monitoring
     */
    initializeMonitoring() {
        this.startSystemMonitoring();
        this.startMemoryMonitoring();
        this.startCPUMonitoring();
        console.log('Performance monitoring initialized');
    }

    /**
     * Start system monitoring
     */
    startSystemMonitoring() {
        this.monitoringInterval = setInterval(() => {
            this.updateSystemMetrics();
            this.updateEnergyMetrics();
            this.checkAlerts();
            this.cleanupHistory();
        }, 1000); // Update every second
    }

    /**
     * Start memory monitoring
     */
    startMemoryMonitoring() {
        if (global.gc) {
            setInterval(() => {
                global.gc();
            }, 30000); // Force garbage collection every 30 seconds
        }
    }

    /**
     * Start CPU monitoring
     */
    startCPUMonitoring() {
        const cpuUsage = process.cpuUsage();
        let lastCpuUsage = cpuUsage;
        let lastTime = Date.now();

        setInterval(() => {
            const currentCpuUsage = process.cpuUsage(lastCpuUsage);
            const currentTime = Date.now();
            const timeDiff = (currentTime - lastTime) / 1000;

            const cpuPercent = (currentCpuUsage.user + currentCpuUsage.system) / (timeDiff * 1000000) * 100;
            
            this.metrics.system.cpuUsage = Math.min(100, Math.max(0, cpuPercent));
            
            lastCpuUsage = currentCpuUsage;
            lastTime = currentTime;
        }, 1000);
    }

    /**
     * Update system metrics
     */
    updateSystemMetrics() {
        const memUsage = process.memoryUsage();
        const totalMem = os.totalmem();
        const freeMem = os.freemem();

        this.metrics.system = {
            cpuUsage: this.metrics.system.cpuUsage,
            memoryUsage: Math.round((memUsage.heapUsed / 1024 / 1024) * 100) / 100, // MB
            memoryTotal: Math.round((totalMem / 1024 / 1024) * 100) / 100, // MB
            memoryFree: Math.round((freeMem / 1024 / 1024) * 100) / 100, // MB
            uptime: Math.round((Date.now() - this.startTime) / 1000), // seconds
            loadAverage: os.loadavg()
        };

        // Add to history
        this.history.system.push({
            timestamp: Date.now(),
            ...this.metrics.system
        });
    }

    /**
     * Update energy metrics
     */
    updateEnergyMetrics() {
        // This would typically get data from the EnergyOptimizer
        // For now, we'll simulate some metrics
        const energyData = {
            timestamp: Date.now(),
            level: 85, // This would come from EnergyOptimizer
            consumed: 5,
            efficiency: 0.8
        };

        this.history.energy.push(energyData);

        // Update metrics
        const recentEnergy = this.history.energy.slice(-100); // Last 100 readings
        this.metrics.energy.totalConsumed = recentEnergy.reduce((sum, data) => sum + data.consumed, 0);
        this.metrics.energy.averageConsumption = this.metrics.energy.totalConsumed / recentEnergy.length;
        this.metrics.energy.peakConsumption = Math.max(...recentEnergy.map(data => data.consumed));
        this.metrics.energy.efficiency = recentEnergy.reduce((sum, data) => sum + data.efficiency, 0) / recentEnergy.length;
    }

    /**
     * Record algorithm execution
     */
    recordAlgorithmExecution(algorithmType, executionTime, success, energyConsumed) {
        const execution = {
            timestamp: Date.now(),
            algorithmType,
            executionTime,
            success,
            energyConsumed
        };

        this.history.algorithm.push(execution);

        // Update metrics
        this.metrics.algorithm.executions++;
        this.metrics.algorithm.totalTime += executionTime;
        this.metrics.algorithm.averageTime = this.metrics.algorithm.totalTime / this.metrics.algorithm.executions;
        this.metrics.algorithm.minTime = Math.min(this.metrics.algorithm.minTime, executionTime);
        this.metrics.algorithm.maxTime = Math.max(this.metrics.algorithm.maxTime, executionTime);

        if (success) {
            this.metrics.algorithm.successRate = 
                (this.metrics.algorithm.executions - this.metrics.algorithm.errors) / this.metrics.algorithm.executions;
        } else {
            this.metrics.algorithm.errors++;
        }

        // Update energy metrics
        this.metrics.energy.totalConsumed += energyConsumed;
        this.metrics.energy.averageConsumption = this.metrics.energy.totalConsumed / this.metrics.algorithm.executions;
        this.metrics.energy.peakConsumption = Math.max(this.metrics.energy.peakConsumption, energyConsumed);
    }

    /**
     * Record API request
     */
    recordAPIRequest(responseTime, success) {
        const request = {
            timestamp: Date.now(),
            responseTime,
            success
        };

        this.history.api.push(request);

        // Update metrics
        this.metrics.api.requests++;
        if (success) {
            this.metrics.api.responses++;
        } else {
            this.metrics.api.errors++;
        }

        // Update average response time
        const totalTime = this.history.api.reduce((sum, req) => sum + req.responseTime, 0);
        this.metrics.api.averageResponseTime = totalTime / this.history.api.length;

        // Calculate throughput (requests per minute)
        const now = Date.now();
        const oneMinuteAgo = now - 60000;
        const recentRequests = this.history.api.filter(req => req.timestamp > oneMinuteAgo);
        this.metrics.api.throughput = recentRequests.length;
    }

    /**
     * Check for alerts
     */
    checkAlerts() {
        const alerts = [];

        // CPU usage alert
        if (this.metrics.system.cpuUsage > this.thresholds.cpu) {
            alerts.push({
                type: 'cpu',
                level: 'warning',
                message: `High CPU usage: ${this.metrics.system.cpuUsage.toFixed(1)}%`,
                timestamp: Date.now()
            });
        }

        // Memory usage alert
        const memoryUsagePercent = (this.metrics.system.memoryUsage / this.metrics.system.memoryTotal) * 100;
        if (memoryUsagePercent > this.thresholds.memory) {
            alerts.push({
                type: 'memory',
                level: 'warning',
                message: `High memory usage: ${memoryUsagePercent.toFixed(1)}%`,
                timestamp: Date.now()
            });
        }

        // Response time alert
        if (this.metrics.api.averageResponseTime > this.thresholds.responseTime) {
            alerts.push({
                type: 'response_time',
                level: 'warning',
                message: `Slow response time: ${this.metrics.api.averageResponseTime.toFixed(0)}ms`,
                timestamp: Date.now()
            });
        }

        // Error rate alert
        const errorRate = this.metrics.api.requests > 0 ? 
            (this.metrics.api.errors / this.metrics.api.requests) * 100 : 0;
        if (errorRate > this.thresholds.errorRate) {
            alerts.push({
                type: 'error_rate',
                level: 'error',
                message: `High error rate: ${errorRate.toFixed(1)}%`,
                timestamp: Date.now()
            });
        }

        // Energy level alert
        if (this.metrics.energy.level < this.thresholds.energyLevel) {
            alerts.push({
                type: 'energy',
                level: 'critical',
                message: `Low energy level: ${this.metrics.energy.level}%`,
                timestamp: Date.now()
            });
        }

        // Add new alerts
        this.alerts.push(...alerts);

        // Log critical alerts
        alerts.filter(alert => alert.level === 'critical').forEach(alert => {
            console.error('CRITICAL ALERT:', alert.message);
        });
    }

    /**
     * Clean up old history data
     */
    cleanupHistory() {
        const maxHistorySize = 1000;
        const oneHourAgo = Date.now() - 3600000;

        // Clean up algorithm history
        if (this.history.algorithm.length > maxHistorySize) {
            this.history.algorithm = this.history.algorithm.slice(-maxHistorySize);
        }

        // Clean up energy history
        if (this.history.energy.length > maxHistorySize) {
            this.history.energy = this.history.energy.slice(-maxHistorySize);
        }

        // Clean up system history
        if (this.history.system.length > maxHistorySize) {
            this.history.system = this.history.system.slice(-maxHistorySize);
        }

        // Clean up API history
        if (this.history.api.length > maxHistorySize) {
            this.history.api = this.history.api.slice(-maxHistorySize);
        }

        // Clean up old alerts
        this.alerts = this.alerts.filter(alert => alert.timestamp > oneHourAgo);
    }

    /**
     * Get performance metrics
     */
    getMetrics() {
        return {
            ...this.metrics,
            alerts: this.alerts.slice(-10), // Last 10 alerts
            thresholds: this.thresholds,
            uptime: Date.now() - this.startTime
        };
    }

    /**
     * Get detailed analytics
     */
    getAnalytics() {
        const now = Date.now();
        const oneHourAgo = now - 3600000;
        const oneDayAgo = now - 86400000;

        return {
            current: this.getMetrics(),
            hourly: this.getAnalyticsForPeriod(oneHourAgo, now),
            daily: this.getAnalyticsForPeriod(oneDayAgo, now),
            trends: this.calculateTrends(),
            recommendations: this.getRecommendations()
        };
    }

    /**
     * Get analytics for a specific period
     */
    getAnalyticsForPeriod(startTime, endTime) {
        const filterByTime = (data) => data.filter(item => 
            item.timestamp >= startTime && item.timestamp <= endTime
        );

        const algorithmData = filterByTime(this.history.algorithm);
        const energyData = filterByTime(this.history.energy);
        const systemData = filterByTime(this.history.system);
        const apiData = filterByTime(this.history.api);

        return {
            algorithm: {
                executions: algorithmData.length,
                averageTime: algorithmData.length > 0 ? 
                    algorithmData.reduce((sum, item) => sum + item.executionTime, 0) / algorithmData.length : 0,
                successRate: algorithmData.length > 0 ? 
                    algorithmData.filter(item => item.success).length / algorithmData.length : 0,
                energyConsumed: algorithmData.reduce((sum, item) => sum + item.energyConsumed, 0)
            },
            energy: {
                totalConsumed: energyData.reduce((sum, item) => sum + item.consumed, 0),
                averageEfficiency: energyData.length > 0 ? 
                    energyData.reduce((sum, item) => sum + item.efficiency, 0) / energyData.length : 0,
                peakConsumption: energyData.length > 0 ? 
                    Math.max(...energyData.map(item => item.consumed)) : 0
            },
            system: {
                averageCpuUsage: systemData.length > 0 ? 
                    systemData.reduce((sum, item) => sum + item.cpuUsage, 0) / systemData.length : 0,
                averageMemoryUsage: systemData.length > 0 ? 
                    systemData.reduce((sum, item) => sum + item.memoryUsage, 0) / systemData.length : 0,
                peakMemoryUsage: systemData.length > 0 ? 
                    Math.max(...systemData.map(item => item.memoryUsage)) : 0
            },
            api: {
                requests: apiData.length,
                averageResponseTime: apiData.length > 0 ? 
                    apiData.reduce((sum, item) => sum + item.responseTime, 0) / apiData.length : 0,
                successRate: apiData.length > 0 ? 
                    apiData.filter(item => item.success).length / apiData.length : 0,
                throughput: apiData.length / ((endTime - startTime) / 60000) // requests per minute
            }
        };
    }

    /**
     * Calculate trends
     */
    calculateTrends() {
        const now = Date.now();
        const oneHourAgo = now - 3600000;
        const twoHoursAgo = now - 7200000;

        const currentHour = this.getAnalyticsForPeriod(oneHourAgo, now);
        const previousHour = this.getAnalyticsForPeriod(twoHoursAgo, oneHourAgo);

        return {
            algorithm: {
                executionTrend: this.calculateTrend(
                    previousHour.algorithm.executions,
                    currentHour.algorithm.executions
                ),
                performanceTrend: this.calculateTrend(
                    previousHour.algorithm.averageTime,
                    currentHour.algorithm.averageTime,
                    true // Lower is better
                )
            },
            energy: {
                consumptionTrend: this.calculateTrend(
                    previousHour.energy.totalConsumed,
                    currentHour.energy.totalConsumed
                ),
                efficiencyTrend: this.calculateTrend(
                    previousHour.energy.averageEfficiency,
                    currentHour.energy.averageEfficiency
                )
            },
            system: {
                cpuTrend: this.calculateTrend(
                    previousHour.system.averageCpuUsage,
                    currentHour.system.averageCpuUsage
                ),
                memoryTrend: this.calculateTrend(
                    previousHour.system.averageMemoryUsage,
                    currentHour.system.averageMemoryUsage
                )
            },
            api: {
                responseTimeTrend: this.calculateTrend(
                    previousHour.api.averageResponseTime,
                    currentHour.api.averageResponseTime,
                    true // Lower is better
                ),
                throughputTrend: this.calculateTrend(
                    previousHour.api.throughput,
                    currentHour.api.throughput
                )
            }
        };
    }

    /**
     * Calculate trend percentage
     */
    calculateTrend(oldValue, newValue, lowerIsBetter = false) {
        if (oldValue === 0) return newValue > 0 ? 100 : 0;
        
        const change = ((newValue - oldValue) / oldValue) * 100;
        const trend = lowerIsBetter ? -change : change;
        
        return Math.round(trend * 100) / 100;
    }

    /**
     * Get performance recommendations
     */
    getRecommendations() {
        const recommendations = [];

        // CPU recommendations
        if (this.metrics.system.cpuUsage > 80) {
            recommendations.push({
                type: 'cpu',
                priority: 'high',
                message: 'Consider reducing algorithm complexity or implementing parallel processing',
                action: 'Enable parallel processing boosters'
            });
        }

        // Memory recommendations
        const memoryUsagePercent = (this.metrics.system.memoryUsage / this.metrics.system.memoryTotal) * 100;
        if (memoryUsagePercent > 80) {
            recommendations.push({
                type: 'memory',
                priority: 'high',
                message: 'Memory usage is high, consider enabling memory optimization',
                action: 'Enable memory optimization boosters'
            });
        }

        // Response time recommendations
        if (this.metrics.api.averageResponseTime > 3000) {
            recommendations.push({
                type: 'performance',
                priority: 'medium',
                message: 'Response times are slow, consider enabling caching',
                action: 'Enable caching boosters'
            });
        }

        // Energy recommendations
        if (this.metrics.energy.efficiency < 0.7) {
            recommendations.push({
                type: 'energy',
                priority: 'medium',
                message: 'Energy efficiency is low, consider switching to eco mode',
                action: 'Switch to eco power mode'
            });
        }

        // Error rate recommendations
        const errorRate = this.metrics.api.requests > 0 ? 
            (this.metrics.api.errors / this.metrics.api.requests) * 100 : 0;
        if (errorRate > 5) {
            recommendations.push({
                type: 'reliability',
                priority: 'high',
                message: 'High error rate detected, check system logs',
                action: 'Review error logs and system health'
            });
        }

        return recommendations;
    }

    /**
     * Get performance report
     */
    getPerformanceReport() {
        const analytics = this.getAnalytics();
        
        return {
            summary: {
                uptime: this.formatUptime(analytics.current.uptime),
                totalExecutions: analytics.current.algorithm.executions,
                successRate: `${(analytics.current.algorithm.successRate * 100).toFixed(1)}%`,
                averageResponseTime: `${analytics.current.api.averageResponseTime.toFixed(0)}ms`,
                energyEfficiency: `${(analytics.current.energy.efficiency * 100).toFixed(1)}%`
            },
            metrics: analytics.current,
            trends: analytics.trends,
            recommendations: analytics.recommendations,
            alerts: this.alerts.slice(-20), // Last 20 alerts
            generatedAt: new Date().toISOString()
        };
    }

    /**
     * Format uptime
     */
    formatUptime(milliseconds) {
        const seconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (days > 0) return `${days}d ${hours % 24}h ${minutes % 60}m`;
        if (hours > 0) return `${hours}h ${minutes % 60}m`;
        if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
        return `${seconds}s`;
    }

    /**
     * Set alert thresholds
     */
    setThresholds(newThresholds) {
        this.thresholds = { ...this.thresholds, ...newThresholds };
        console.log('Alert thresholds updated:', this.thresholds);
    }

    /**
     * Get system health score
     */
    getHealthScore() {
        let score = 100;

        // CPU penalty
        if (this.metrics.system.cpuUsage > 90) score -= 20;
        else if (this.metrics.system.cpuUsage > 80) score -= 10;

        // Memory penalty
        const memoryUsagePercent = (this.metrics.system.memoryUsage / this.metrics.system.memoryTotal) * 100;
        if (memoryUsagePercent > 90) score -= 20;
        else if (memoryUsagePercent > 80) score -= 10;

        // Response time penalty
        if (this.metrics.api.averageResponseTime > 10000) score -= 20;
        else if (this.metrics.api.averageResponseTime > 5000) score -= 10;

        // Error rate penalty
        const errorRate = this.metrics.api.requests > 0 ? 
            (this.metrics.api.errors / this.metrics.api.requests) * 100 : 0;
        if (errorRate > 10) score -= 20;
        else if (errorRate > 5) score -= 10;

        // Energy efficiency penalty
        if (this.metrics.energy.efficiency < 0.5) score -= 15;
        else if (this.metrics.energy.efficiency < 0.7) score -= 5;

        return Math.max(0, Math.min(100, score));
    }

    /**
     * Export performance data
     */
    exportData(format = 'json') {
        const data = {
            metrics: this.metrics,
            history: this.history,
            alerts: this.alerts,
            thresholds: this.thresholds,
            exportedAt: new Date().toISOString()
        };

        if (format === 'json') {
            return JSON.stringify(data, null, 2);
        } else if (format === 'csv') {
            return this.convertToCSV(data);
        }

        return data;
    }

    /**
     * Convert data to CSV format
     */
    convertToCSV(data) {
        // This is a simplified CSV conversion
        // In a real implementation, you'd want a proper CSV library
        let csv = 'timestamp,type,value\n';
        
        data.history.algorithm.forEach(item => {
            csv += `${item.timestamp},algorithm_execution_time,${item.executionTime}\n`;
        });

        data.history.energy.forEach(item => {
            csv += `${item.timestamp},energy_consumed,${item.consumed}\n`;
        });

        return csv;
    }

    /**
     * Stop monitoring
     */
    stop() {
        if (this.monitoringInterval) {
            clearInterval(this.monitoringInterval);
            this.monitoringInterval = null;
        }
        this.isMonitoring = false;
        console.log('Performance monitoring stopped');
    }

    /**
     * Reset all metrics
     */
    reset() {
        this.metrics = {
            algorithm: {
                executions: 0,
                totalTime: 0,
                averageTime: 0,
                minTime: Infinity,
                maxTime: 0,
                successRate: 0,
                errors: 0
            },
            energy: {
                totalConsumed: 0,
                averageConsumption: 0,
                peakConsumption: 0,
                efficiency: 0,
                recoveryRate: 0
            },
            system: {
                cpuUsage: 0,
                memoryUsage: 0,
                memoryTotal: 0,
                memoryFree: 0,
                uptime: 0,
                loadAverage: []
            },
            api: {
                requests: 0,
                responses: 0,
                errors: 0,
                averageResponseTime: 0,
                throughput: 0
            }
        };

        this.history = {
            algorithm: [],
            energy: [],
            system: [],
            api: []
        };

        this.alerts = [];
        this.startTime = Date.now();
        
        console.log('Performance metrics reset');
    }
}

module.exports = PerformanceMonitor;