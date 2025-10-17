/**
 * Algorithm Energy Generator - Frontend Application
 * Interactive web interface with real-time energy management and API boosters
 */

class AlgorithmEnergyGenerator {
    constructor() {
        this.energyLevel = 100;
        this.currentAlgorithm = null;
        this.performanceChart = null;
        this.performanceData = [];
        this.boosterStates = {
            caching: false,
            parallel: false,
            memory: false,
            network: false
        };
        
        this.initializeApp();
        this.setupEventListeners();
        this.initializePerformanceChart();
        this.startPerformanceMonitoring();
    }

    /**
     * Initialize the application
     */
    initializeApp() {
        this.updateEnergyDisplay();
        this.updateAlgorithmTabs();
        this.updateBoosterStatus();
        this.showStatusMessage('Algorithm Energy Generator initialized successfully!', 'success');
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Energy controls
        document.getElementById('rechargeBtn').addEventListener('click', () => this.rechargeEnergy());
        document.getElementById('optimizeBtn').addEventListener('click', () => this.autoOptimize());
        document.getElementById('powerMode').addEventListener('change', (e) => this.changePowerMode(e.target.value));

        // Algorithm generation
        document.getElementById('generateBtn').addEventListener('click', () => this.generateAlgorithm());
        document.getElementById('boostBtn').addEventListener('click', () => this.applyAPIBoosters());
        document.getElementById('optimizeEnergyBtn').addEventListener('click', () => this.optimizeEnergy());

        // Algorithm tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchAlgorithmTab(e.target.dataset.type));
        });

        // Data size slider
        document.getElementById('dataSize').addEventListener('input', (e) => {
            document.getElementById('dataSizeValue').textContent = e.target.value;
        });

        // Booster controls
        document.getElementById('enableCaching').addEventListener('click', () => this.toggleBooster('caching'));
        document.getElementById('enableParallel').addEventListener('click', () => this.toggleBooster('parallel'));
        document.getElementById('enableMemoryOpt').addEventListener('click', () => this.toggleBooster('memory'));
        document.getElementById('enableNetworkOpt').addEventListener('click', () => this.toggleBooster('network'));

        // Quick actions
        document.getElementById('generateAllBtn').addEventListener('click', () => this.generateAllAlgorithms());
        document.getElementById('benchmarkBtn').addEventListener('click', () => this.runBenchmark());
        document.getElementById('exportBtn').addEventListener('click', () => this.exportCode());
        document.getElementById('clearBtn').addEventListener('click', () => this.clearAll());
    }

    /**
     * Switch algorithm tab
     */
    switchAlgorithmTab(type) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-type="${type}"]`).classList.add('active');

        // Update algorithm options based on type
        this.updateAlgorithmOptions(type);
    }

    /**
     * Update algorithm options based on type
     */
    updateAlgorithmOptions(type) {
        const algorithmSelect = document.getElementById('algorithmType');
        algorithmSelect.innerHTML = '';

        const algorithms = {
            sorting: [
                { value: 'quicksort', text: 'Quick Sort' },
                { value: 'mergesort', text: 'Merge Sort' },
                { value: 'heapsort', text: 'Heap Sort' },
                { value: 'radixsort', text: 'Radix Sort' },
                { value: 'timsort', text: 'Tim Sort' }
            ],
            searching: [
                { value: 'binary', text: 'Binary Search' },
                { value: 'linear', text: 'Linear Search' },
                { value: 'interpolation', text: 'Interpolation Search' },
                { value: 'exponential', text: 'Exponential Search' },
                { value: 'fibonacci', text: 'Fibonacci Search' }
            ],
            graph: [
                { value: 'dijkstra', text: 'Dijkstra\'s Algorithm' },
                { value: 'astar', text: 'A* Algorithm' },
                { value: 'bellmanford', text: 'Bellman-Ford Algorithm' },
                { value: 'floydwarshall', text: 'Floyd-Warshall Algorithm' },
                { value: 'prim', text: 'Prim\'s Algorithm' },
                { value: 'kruskal', text: 'Kruskal\'s Algorithm' }
            ],
            ml: [
                { value: 'linear-regression', text: 'Linear Regression' },
                { value: 'logistic-regression', text: 'Logistic Regression' },
                { value: 'decision-tree', text: 'Decision Tree' },
                { value: 'random-forest', text: 'Random Forest' },
                { value: 'neural-network', text: 'Neural Network' },
                { value: 'k-means', text: 'K-Means Clustering' }
            ]
        };

        algorithms[type].forEach(algorithm => {
            const option = document.createElement('option');
            option.value = algorithm.value;
            option.textContent = algorithm.text;
            algorithmSelect.appendChild(option);
        });
    }

    /**
     * Generate algorithm
     */
    async generateAlgorithm() {
        this.showLoading(true);
        
        try {
            const algorithmType = document.getElementById('algorithmType').value;
            const dataSize = parseInt(document.getElementById('dataSize').value);
            const optimizationLevel = document.getElementById('optimizationLevel').value;

            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    type: algorithmType,
                    dataSize: dataSize,
                    optimizationLevel: optimizationLevel,
                    energyLevel: this.energyLevel
                })
            });

            if (!response.ok) {
                throw new Error('Failed to generate algorithm');
            }

            const result = await response.json();
            this.currentAlgorithm = result;

            // Update display
            this.displayAlgorithm(result);
            this.updateAlgorithmStats(result);
            this.consumeEnergy(result.estimatedEnergy || 5);

            this.showStatusMessage(`Generated ${algorithmType} algorithm successfully!`, 'success');

        } catch (error) {
            console.error('Error generating algorithm:', error);
            this.showStatusMessage('Failed to generate algorithm: ' + error.message, 'error');
        } finally {
            this.showLoading(false);
        }
    }

    /**
     * Display generated algorithm
     */
    displayAlgorithm(algorithm) {
        const codeElement = document.getElementById('algorithmCode');
        codeElement.textContent = algorithm.algorithm || 'No algorithm generated';
        
        // Add syntax highlighting (basic)
        this.highlightCode(codeElement);
    }

    /**
     * Basic syntax highlighting
     */
    highlightCode(element) {
        const code = element.textContent;
        const highlighted = code
            .replace(/\b(function|if|else|for|while|return|const|let|var)\b/g, '<span style="color: #e74c3c;">$1</span>')
            .replace(/\b(true|false|null|undefined)\b/g, '<span style="color: #9b59b6;">$1</span>')
            .replace(/\b(\d+)\b/g, '<span style="color: #f39c12;">$1</span>')
            .replace(/(["'`])((?:\\.|(?!\1)[^\\])*?)\1/g, '<span style="color: #27ae60;">$1$2$1</span>')
            .replace(/\/\/.*$/gm, '<span style="color: #7f8c8d;">$&</span>')
            .replace(/\/\*[\s\S]*?\*\//g, '<span style="color: #7f8c8d;">$&</span>');
        
        element.innerHTML = highlighted;
    }

    /**
     * Update algorithm statistics
     */
    updateAlgorithmStats(algorithm) {
        document.getElementById('timeComplexity').textContent = algorithm.timeComplexity || '-';
        document.getElementById('spaceComplexity').textContent = algorithm.spaceComplexity || '-';
        document.getElementById('energyEfficiency').textContent = 
            algorithm.energyEfficiency ? `${Math.round(algorithm.energyEfficiency * 100)}%` : '-';
        document.getElementById('estimatedEnergy').textContent = 
            algorithm.estimatedEnergy ? `${algorithm.estimatedEnergy} units` : '-';
    }

    /**
     * Apply API boosters
     */
    async applyAPIBoosters() {
        if (!this.currentAlgorithm) {
            this.showStatusMessage('Please generate an algorithm first', 'warning');
            return;
        }

        this.showLoading(true);

        try {
            const response = await fetch('/api/boost', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    algorithm: this.currentAlgorithm,
                    boosters: this.boosterStates
                })
            });

            if (!response.ok) {
                throw new Error('Failed to apply API boosters');
            }

            const result = await response.json();
            this.currentAlgorithm = result;

            this.displayAlgorithm(result);
            this.updateAlgorithmStats(result);

            this.showStatusMessage('API boosters applied successfully!', 'success');

        } catch (error) {
            console.error('Error applying API boosters:', error);
            this.showStatusMessage('Failed to apply API boosters: ' + error.message, 'error');
        } finally {
            this.showLoading(false);
        }
    }

    /**
     * Optimize energy
     */
    async optimizeEnergy() {
        if (!this.currentAlgorithm) {
            this.showStatusMessage('Please generate an algorithm first', 'warning');
            return;
        }

        this.showLoading(true);

        try {
            const response = await fetch('/api/optimize-energy', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    algorithm: this.currentAlgorithm,
                    energyLevel: this.energyLevel
                })
            });

            if (!response.ok) {
                throw new Error('Failed to optimize energy');
            }

            const result = await response.json();
            this.currentAlgorithm = result;

            this.displayAlgorithm(result);
            this.updateAlgorithmStats(result);

            this.showStatusMessage('Energy optimization applied successfully!', 'success');

        } catch (error) {
            console.error('Error optimizing energy:', error);
            this.showStatusMessage('Failed to optimize energy: ' + error.message, 'error');
        } finally {
            this.showLoading(false);
        }
    }

    /**
     * Toggle booster state
     */
    toggleBooster(type) {
        this.boosterStates[type] = !this.boosterStates[type];
        this.updateBoosterStatus();
        
        const status = this.boosterStates[type] ? 'enabled' : 'disabled';
        this.showStatusMessage(`${type} booster ${status}`, 'success');
    }

    /**
     * Update booster status display
     */
    updateBoosterStatus() {
        Object.keys(this.boosterStates).forEach(type => {
            const element = document.getElementById(`${type}Status`);
            if (element) {
                element.textContent = this.boosterStates[type] ? 'Enabled' : 'Disabled';
                element.className = `status-value ${this.boosterStates[type] ? 'enabled' : ''}`;
            }
        });
    }

    /**
     * Recharge energy
     */
    rechargeEnergy() {
        this.energyLevel = Math.min(100, this.energyLevel + 25);
        this.updateEnergyDisplay();
        this.showStatusMessage('Energy recharged!', 'success');
    }

    /**
     * Auto optimize
     */
    autoOptimize() {
        // Enable all boosters
        Object.keys(this.boosterStates).forEach(key => {
            this.boosterStates[key] = true;
        });
        
        this.updateBoosterStatus();
        this.showStatusMessage('All optimizations enabled!', 'success');
    }

    /**
     * Change power mode
     */
    changePowerMode(mode) {
        const modeMultipliers = {
            eco: 0.5,
            balanced: 0.8,
            performance: 1.0,
            turbo: 1.5
        };

        this.energyLevel = Math.min(100, this.energyLevel * modeMultipliers[mode]);
        this.updateEnergyDisplay();
        this.showStatusMessage(`Switched to ${mode} mode`, 'success');
    }

    /**
     * Update energy display
     */
    updateEnergyDisplay() {
        const energyFill = document.getElementById('energyFill');
        const energyText = document.getElementById('energyText');
        
        energyFill.style.width = `${this.energyLevel}%`;
        energyText.textContent = `${Math.round(this.energyLevel)}%`;

        // Update energy bar color based on level
        if (this.energyLevel < 25) {
            energyFill.style.background = 'linear-gradient(90deg, #e74c3c 0%, #e74c3c 100%)';
        } else if (this.energyLevel < 50) {
            energyFill.style.background = 'linear-gradient(90deg, #f39c12 0%, #f39c12 100%)';
        } else {
            energyFill.style.background = 'linear-gradient(90deg, #e74c3c 0%, #f39c12 50%, #27ae60 100%)';
        }

        // Add animation for low energy
        if (this.energyLevel < 25) {
            energyFill.classList.add('animating');
        } else {
            energyFill.classList.remove('animating');
        }
    }

    /**
     * Consume energy
     */
    consumeEnergy(amount) {
        this.energyLevel = Math.max(0, this.energyLevel - amount);
        this.updateEnergyDisplay();
        
        if (this.energyLevel < 25) {
            this.showStatusMessage('Energy level is low! Consider recharging.', 'warning');
        }
    }

    /**
     * Generate all algorithms
     */
    async generateAllAlgorithms() {
        this.showLoading(true);
        
        try {
            const algorithms = ['quicksort', 'mergesort', 'heapsort', 'binary', 'linear', 'dijkstra'];
            const results = [];

            for (const algorithm of algorithms) {
                try {
                    const response = await fetch('/api/generate', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            type: algorithm,
                            dataSize: 1000,
                            optimizationLevel: 'advanced',
                            energyLevel: this.energyLevel
                        })
                    });

                    if (response.ok) {
                        const result = await response.json();
                        results.push(result);
                    }
                } catch (error) {
                    console.error(`Failed to generate ${algorithm}:`, error);
                }
            }

            this.showStatusMessage(`Generated ${results.length} algorithms successfully!`, 'success');

        } catch (error) {
            console.error('Error generating all algorithms:', error);
            this.showStatusMessage('Failed to generate all algorithms', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    /**
     * Run benchmark
     */
    async runBenchmark() {
        this.showLoading(true);
        
        try {
            const response = await fetch('/api/benchmark', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    algorithms: ['quicksort', 'mergesort', 'heapsort'],
                    dataSizes: [1000, 5000, 10000]
                })
            });

            if (!response.ok) {
                throw new Error('Benchmark failed');
            }

            const results = await response.json();
            this.displayBenchmarkResults(results);
            this.showStatusMessage('Benchmark completed successfully!', 'success');

        } catch (error) {
            console.error('Error running benchmark:', error);
            this.showStatusMessage('Benchmark failed: ' + error.message, 'error');
        } finally {
            this.showLoading(false);
        }
    }

    /**
     * Display benchmark results
     */
    displayBenchmarkResults(results) {
        const codeElement = document.getElementById('algorithmCode');
        codeElement.textContent = JSON.stringify(results, null, 2);
    }

    /**
     * Export code
     */
    exportCode() {
        if (!this.currentAlgorithm) {
            this.showStatusMessage('No algorithm to export', 'warning');
            return;
        }

        const code = this.currentAlgorithm.algorithm;
        const blob = new Blob([code], { type: 'text/javascript' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `algorithm_${Date.now()}.js`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showStatusMessage('Code exported successfully!', 'success');
    }

    /**
     * Clear all
     */
    clearAll() {
        this.currentAlgorithm = null;
        document.getElementById('algorithmCode').textContent = '';
        document.getElementById('timeComplexity').textContent = '-';
        document.getElementById('spaceComplexity').textContent = '-';
        document.getElementById('energyEfficiency').textContent = '-';
        document.getElementById('estimatedEnergy').textContent = '-';
        
        this.showStatusMessage('All data cleared', 'success');
    }

    /**
     * Initialize performance chart
     */
    initializePerformanceChart() {
        const ctx = document.getElementById('performanceChart').getContext('2d');
        
        this.performanceChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Response Time (ms)',
                    data: [],
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    tension: 0.4
                }, {
                    label: 'Memory Usage (MB)',
                    data: [],
                    borderColor: '#e74c3c',
                    backgroundColor: 'rgba(231, 76, 60, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                },
                plugins: {
                    legend: {
                        display: true
                    }
                }
            }
        });
    }

    /**
     * Start performance monitoring
     */
    startPerformanceMonitoring() {
        setInterval(() => {
            this.updatePerformanceMetrics();
        }, 1000);
    }

    /**
     * Update performance metrics
     */
    updatePerformanceMetrics() {
        // Simulate performance data
        const responseTime = Math.random() * 100 + 50;
        const memoryUsage = Math.random() * 100 + 200;
        const cacheHits = Math.floor(Math.random() * 100);
        const energyConsumed = Math.random() * 10;

        // Update metric displays
        document.getElementById('responseTime').textContent = `${Math.round(responseTime)}ms`;
        document.getElementById('memoryUsage').textContent = `${Math.round(memoryUsage)}MB`;
        document.getElementById('cacheHits').textContent = cacheHits;
        document.getElementById('energyConsumed').textContent = `${Math.round(energyConsumed)}`;

        // Update chart
        const now = new Date().toLocaleTimeString();
        this.performanceData.push({ time: now, responseTime, memoryUsage });

        if (this.performanceData.length > 20) {
            this.performanceData.shift();
        }

        this.performanceChart.data.labels = this.performanceData.map(d => d.time);
        this.performanceChart.data.datasets[0].data = this.performanceData.map(d => d.responseTime);
        this.performanceChart.data.datasets[1].data = this.performanceData.map(d => d.memoryUsage);
        this.performanceChart.update('none');
    }

    /**
     * Show loading overlay
     */
    showLoading(show) {
        const overlay = document.getElementById('loadingOverlay');
        if (show) {
            overlay.classList.add('show');
        } else {
            overlay.classList.remove('show');
        }
    }

    /**
     * Show status message
     */
    showStatusMessage(message, type = 'info') {
        const messagesContainer = document.getElementById('statusMessages');
        const messageElement = document.createElement('div');
        messageElement.className = `status-message ${type}`;
        messageElement.textContent = message;
        
        messagesContainer.appendChild(messageElement);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.parentNode.removeChild(messageElement);
            }
        }, 5000);
    }

    /**
     * Update algorithm tabs
     */
    updateAlgorithmTabs() {
        // Set default tab
        this.switchAlgorithmTab('sorting');
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AlgorithmEnergyGenerator();
});

// Add some utility functions
window.AlgorithmEnergyGenerator = AlgorithmEnergyGenerator;