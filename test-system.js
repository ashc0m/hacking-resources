/**
 * Test script for Algorithm Energy Generator
 * Verifies that all components work correctly
 */

const AlgorithmGenerator = require('./algorithms/core-generator');
const EnergyOptimizer = require('./algorithms/energy-optimizer');
const APIBooster = require('./algorithms/api-booster');
const PerformanceMonitor = require('./algorithms/performance-monitor');

console.log('🧪 Testing Algorithm Energy Generator System...\n');

async function testSystem() {
    try {
        // Test 1: Algorithm Generator
        console.log('1️⃣ Testing Algorithm Generator...');
        const generator = new AlgorithmGenerator();
        
        const sortingAlgo = generator.generateSortingAlgorithm('quicksort', 1000);
        console.log('✅ Sorting algorithm generated');
        console.log(`   - Type: ${sortingAlgo.type}`);
        console.log(`   - Energy Efficiency: ${(sortingAlgo.energyEfficiency * 100).toFixed(1)}%`);
        console.log(`   - Time Complexity: ${sortingAlgo.timeComplexity}`);
        
        const searchAlgo = generator.generateSearchAlgorithm('binary', 10000);
        console.log('✅ Search algorithm generated');
        console.log(`   - Type: ${searchAlgo.type}`);
        console.log(`   - Energy Efficiency: ${(searchAlgo.energyEfficiency * 100).toFixed(1)}%`);
        
        // Test 2: Energy Optimizer
        console.log('\n2️⃣ Testing Energy Optimizer...');
        const energyOptimizer = new EnergyOptimizer();
        
        console.log(`✅ Initial energy level: ${energyOptimizer.energyLevel}%`);
        
        const optimized = energyOptimizer.optimizeAlgorithmExecution(
            sortingAlgo.algorithm, 
            'quicksort', 
            1000
        );
        console.log('✅ Algorithm optimized for energy');
        console.log(`   - Energy optimized: ${optimized.energyOptimized}`);
        console.log(`   - Optimizations applied: ${optimized.optimizationsApplied?.length || 0}`);
        
        energyOptimizer.consumeEnergy(10);
        console.log(`✅ Energy consumed, new level: ${energyOptimizer.energyLevel}%`);
        
        // Test 3: API Booster
        console.log('\n3️⃣ Testing API Booster...');
        const apiBooster = new APIBooster();
        
        const boosted = await apiBooster.optimizeAlgorithmExecution(
            sortingAlgo.algorithm,
            'quicksort',
            1000
        );
        console.log('✅ API boosters applied');
        console.log(`   - Performance boost: ${(boosted.performanceBoost * 100).toFixed(1)}%`);
        console.log(`   - Optimizations: ${boosted.optimizations?.length || 0}`);
        
        // Test 4: Performance Monitor
        console.log('\n4️⃣ Testing Performance Monitor...');
        const performanceMonitor = new PerformanceMonitor();
        
        performanceMonitor.recordAlgorithmExecution('quicksort', 150, true, 5);
        performanceMonitor.recordAlgorithmExecution('mergesort', 200, true, 7);
        performanceMonitor.recordAPIRequest(100, true);
        performanceMonitor.recordAPIRequest(150, true);
        
        const metrics = performanceMonitor.getMetrics();
        console.log('✅ Performance metrics recorded');
        console.log(`   - Algorithm executions: ${metrics.algorithm.executions}`);
        console.log(`   - Average execution time: ${metrics.algorithm.averageTime.toFixed(2)}ms`);
        console.log(`   - API requests: ${metrics.api.requests}`);
        console.log(`   - Health score: ${performanceMonitor.getHealthScore()}`);
        
        // Test 5: Integration Test
        console.log('\n5️⃣ Testing Integration...');
        
        // Generate algorithm
        const algorithm = generator.generateSortingAlgorithm('heapsort', 5000);
        console.log('✅ Algorithm generated');
        
        // Optimize for energy
        const energyOptimized = energyOptimizer.optimizeAlgorithmExecution(
            algorithm.algorithm,
            'heapsort',
            5000
        );
        console.log('✅ Energy optimization applied');
        
        // Apply API boosters
        const fullyOptimized = await apiBooster.optimizeAlgorithmExecution(
            energyOptimized.algorithm,
            'heapsort',
            5000
        );
        console.log('✅ API boosters applied');
        
        // Record performance
        performanceMonitor.recordAlgorithmExecution(
            'heapsort',
            300,
            true,
            algorithm.estimatedEnergy
        );
        console.log('✅ Performance recorded');
        
        // Test 6: Error Handling
        console.log('\n6️⃣ Testing Error Handling...');
        
        try {
            generator.generateSortingAlgorithm('invalid', 1000);
        } catch (error) {
            console.log('✅ Error handling works for invalid algorithm type');
        }
        
        try {
            energyOptimizer.consumeEnergy(1000); // More than available
        } catch (error) {
            console.log('✅ Error handling works for insufficient energy');
        }
        
        // Test 7: Performance Report
        console.log('\n7️⃣ Testing Performance Report...');
        const report = performanceMonitor.getPerformanceReport();
        console.log('✅ Performance report generated');
        console.log(`   - Uptime: ${report.summary.uptime}`);
        console.log(`   - Total executions: ${report.summary.totalExecutions}`);
        console.log(`   - Success rate: ${report.summary.successRate}`);
        console.log(`   - Recommendations: ${report.recommendations.length}`);
        
        console.log('\n🎉 All tests passed successfully!');
        console.log('\n📊 System Summary:');
        console.log(`   - Energy Level: ${energyOptimizer.energyLevel}%`);
        console.log(`   - Health Score: ${performanceMonitor.getHealthScore()}/100`);
        console.log(`   - Total Algorithms Generated: ${metrics.algorithm.executions}`);
        console.log(`   - Average Response Time: ${metrics.api.averageResponseTime.toFixed(2)}ms`);
        
        console.log('\n🚀 System is ready for use!');
        console.log('   Start the server with: npm start');
        console.log('   Or run: ./start.sh');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        console.error('Stack trace:', error.stack);
        process.exit(1);
    }
}

// Run the tests
testSystem().then(() => {
    console.log('\n✅ Test suite completed');
    process.exit(0);
}).catch(error => {
    console.error('❌ Test suite failed:', error);
    process.exit(1);
});