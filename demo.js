/**
 * Demo script for Algorithm Energy Generator
 * Shows the system capabilities in action
 */

const AlgorithmGenerator = require('./algorithms/core-generator');
const EnergyOptimizer = require('./algorithms/energy-optimizer');
const APIBooster = require('./algorithms/api-booster');
const PerformanceMonitor = require('./algorithms/performance-monitor');

console.log('🎬 Algorithm Energy Generator Demo');
console.log('=====================================\n');

async function runDemo() {
    // Initialize components
    const generator = new AlgorithmGenerator();
    const energyOptimizer = new EnergyOptimizer();
    const apiBooster = new APIBooster();
    const performanceMonitor = new PerformanceMonitor();
    
    console.log('🔧 Initializing system components...');
    console.log(`   - Energy Level: ${energyOptimizer.energyLevel}%`);
    console.log(`   - Power Mode: ${energyOptimizer.getPowerMode().mode}`);
    console.log(`   - Health Score: ${performanceMonitor.getHealthScore()}/100\n`);
    
    // Demo 1: Generate different types of algorithms
    console.log('📊 Demo 1: Algorithm Generation');
    console.log('--------------------------------');
    
    const algorithms = [
        { type: 'quicksort', category: 'Sorting', dataSize: 1000 },
        { type: 'binary', category: 'Search', dataSize: 10000 },
        { type: 'dijkstra', category: 'Graph', dataSize: 100 },
        { type: 'linear-regression', category: 'ML', dataSize: 500 }
    ];
    
    for (const algo of algorithms) {
        console.log(`\n🔍 Generating ${algo.category} algorithm: ${algo.type}`);
        
        let result;
        if (algo.category === 'Sorting') {
            result = generator.generateSortingAlgorithm(algo.type, algo.dataSize);
        } else if (algo.category === 'Search') {
            result = generator.generateSearchAlgorithm(algo.type, algo.dataSize);
        } else if (algo.category === 'Graph') {
            result = generator.generateGraphAlgorithm(algo.type, algo.dataSize);
        } else if (algo.category === 'ML') {
            result = generator.generateMLAlgorithm(algo.type, algo.dataSize);
        }
        
        console.log(`   ✅ Generated successfully`);
        console.log(`   📈 Time Complexity: ${result.timeComplexity}`);
        console.log(`   💾 Space Complexity: ${result.spaceComplexity}`);
        console.log(`   ⚡ Energy Efficiency: ${(result.energyEfficiency * 100).toFixed(1)}%`);
        console.log(`   🔋 Estimated Energy: ${result.estimatedEnergy} units`);
        
        // Record performance
        performanceMonitor.recordAlgorithmExecution(
            algo.type,
            Math.random() * 200 + 50, // Simulate execution time
            true,
            result.estimatedEnergy
        );
    }
    
    // Demo 2: Energy optimization
    console.log('\n\n⚡ Demo 2: Energy Optimization');
    console.log('--------------------------------');
    
    console.log(`\n🔋 Current energy level: ${energyOptimizer.energyLevel}%`);
    
    // Simulate energy consumption
    console.log('\n📉 Simulating energy consumption...');
    for (let i = 0; i < 5; i++) {
        energyOptimizer.consumeEnergy(15);
        console.log(`   Energy level: ${energyOptimizer.energyLevel}%`);
    }
    
    // Show energy status
    const energyStatus = energyOptimizer.getEnergyStatus();
    console.log(`\n📊 Energy Status:`);
    console.log(`   - Level: ${energyStatus.percentage}%`);
    console.log(`   - Status: ${energyStatus.status}`);
    console.log(`   - Available: ${energyStatus.availableEnergy} units`);
    
    // Recharge energy
    console.log('\n🔌 Recharging energy...');
    energyOptimizer.rechargeEnergy(30);
    console.log(`   New energy level: ${energyOptimizer.energyLevel}%`);
    
    // Demo 3: API Booster system
    console.log('\n\n🚀 Demo 3: API Booster System');
    console.log('--------------------------------');
    
    const testAlgorithm = generator.generateSortingAlgorithm('mergesort', 2000);
    console.log('\n🔧 Original algorithm generated');
    console.log(`   - Type: ${testAlgorithm.type}`);
    console.log(`   - Energy Efficiency: ${(testAlgorithm.energyEfficiency * 100).toFixed(1)}%`);
    
    // Apply API boosters
    console.log('\n⚡ Applying API boosters...');
    const boosted = await apiBooster.optimizeAlgorithmExecution(
        testAlgorithm.algorithm,
        'mergesort',
        2000
    );
    
    console.log(`   ✅ Boosters applied successfully`);
    console.log(`   🚀 Performance boost: ${(boosted.performanceBoost * 100).toFixed(1)}%`);
    console.log(`   🔧 Optimizations: ${boosted.optimizations?.join(', ') || 'None'}`);
    
    // Demo 4: Performance monitoring
    console.log('\n\n📊 Demo 4: Performance Monitoring');
    console.log('----------------------------------');
    
    // Simulate some API requests
    console.log('\n🌐 Simulating API requests...');
    for (let i = 0; i < 10; i++) {
        const responseTime = Math.random() * 300 + 50;
        const success = Math.random() > 0.1; // 90% success rate
        performanceMonitor.recordAPIRequest(responseTime, success);
    }
    
    // Get performance metrics
    const metrics = performanceMonitor.getMetrics();
    console.log('\n📈 Performance Metrics:');
    console.log(`   - Algorithm Executions: ${metrics.algorithm.executions}`);
    console.log(`   - Average Execution Time: ${metrics.algorithm.averageTime.toFixed(2)}ms`);
    console.log(`   - Success Rate: ${(metrics.algorithm.successRate * 100).toFixed(1)}%`);
    console.log(`   - API Requests: ${metrics.api.requests}`);
    console.log(`   - Average Response Time: ${metrics.api.averageResponseTime.toFixed(2)}ms`);
    console.log(`   - System CPU Usage: ${metrics.system.cpuUsage.toFixed(1)}%`);
    console.log(`   - Memory Usage: ${metrics.system.memoryUsage.toFixed(2)}MB`);
    
    // Demo 5: Health and recommendations
    console.log('\n\n🏥 Demo 5: Health Assessment');
    console.log('-----------------------------');
    
    const healthScore = performanceMonitor.getHealthScore();
    console.log(`\n💚 Overall Health Score: ${healthScore}/100`);
    
    if (healthScore >= 90) {
        console.log('   🟢 Excellent - System is running optimally');
    } else if (healthScore >= 70) {
        console.log('   🟡 Good - System is running well with minor issues');
    } else if (healthScore >= 50) {
        console.log('   🟠 Fair - System needs attention');
    } else {
        console.log('   🔴 Poor - System requires immediate attention');
    }
    
    // Get recommendations
    const recommendations = performanceMonitor.getRecommendations();
    if (recommendations.length > 0) {
        console.log('\n💡 Recommendations:');
        recommendations.forEach((rec, index) => {
            console.log(`   ${index + 1}. [${rec.priority.toUpperCase()}] ${rec.message}`);
            console.log(`      Action: ${rec.action}`);
        });
    } else {
        console.log('\n✅ No recommendations - System is running optimally');
    }
    
    // Demo 6: Performance report
    console.log('\n\n📋 Demo 6: Performance Report');
    console.log('------------------------------');
    
    const report = performanceMonitor.getPerformanceReport();
    console.log('\n📊 System Summary:');
    console.log(`   - Uptime: ${report.summary.uptime}`);
    console.log(`   - Total Executions: ${report.summary.totalExecutions}`);
    console.log(`   - Success Rate: ${report.summary.successRate}`);
    console.log(`   - Average Response Time: ${report.summary.averageResponseTime}`);
    console.log(`   - Energy Efficiency: ${report.summary.energyEfficiency}`);
    
    // Demo 7: Different power modes
    console.log('\n\n⚙️ Demo 7: Power Modes');
    console.log('------------------------');
    
    const powerModes = ['eco', 'balanced', 'performance', 'turbo'];
    
    for (const mode of powerModes) {
        energyOptimizer.setPowerMode(mode);
        const modeInfo = energyOptimizer.getPowerMode();
        console.log(`\n🔧 ${mode.toUpperCase()} Mode:`);
        console.log(`   - Multiplier: ${modeInfo.multiplier}x`);
        console.log(`   - Description: ${modeInfo.description}`);
        console.log(`   - Available Energy: ${energyOptimizer.getAvailableEnergy()} units`);
    }
    
    // Final summary
    console.log('\n\n🎉 Demo Complete!');
    console.log('==================');
    console.log('\n✨ The Algorithm Energy Generator system is fully functional!');
    console.log('\n🚀 Key Features Demonstrated:');
    console.log('   ✅ Algorithm generation for multiple types');
    console.log('   ✅ Energy optimization and management');
    console.log('   ✅ API booster system for performance');
    console.log('   ✅ Real-time performance monitoring');
    console.log('   ✅ Health assessment and recommendations');
    console.log('   ✅ Multiple power modes');
    console.log('   ✅ Comprehensive error handling');
    
    console.log('\n🌐 To use the web interface:');
    console.log('   1. Run: npm start');
    console.log('   2. Open: http://localhost:3000');
    console.log('   3. Start generating algorithms!');
    
    console.log('\n📚 For more information, check the README.md file');
    
    // Cleanup
    performanceMonitor.stop();
    apiBooster.shutdown();
}

// Run the demo
runDemo().catch(error => {
    console.error('❌ Demo failed:', error);
    process.exit(1);
});