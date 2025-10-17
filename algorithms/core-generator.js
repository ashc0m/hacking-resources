/**
 * Core Algorithm Generator with Energy Optimization
 * Generates various algorithms with performance and energy efficiency in mind
 */

class AlgorithmGenerator {
    constructor() {
        this.energyLevel = 100;
        this.performanceMode = 'balanced';
        this.cache = new Map();
        this.activeAlgorithms = new Set();
        this.energyOptimization = true;
    }

    /**
     * Generate sorting algorithms with energy optimization
     */
    generateSortingAlgorithm(type = 'quicksort', dataSize = 1000) {
        const algorithms = {
            quicksort: this.generateQuickSort(dataSize),
            mergesort: this.generateMergeSort(dataSize),
            heapsort: this.generateHeapSort(dataSize),
            radixsort: this.generateRadixSort(dataSize),
            timsort: this.generateTimSort(dataSize)
        };

        return {
            algorithm: algorithms[type] || algorithms.quicksort,
            type,
            energyEfficiency: this.calculateEnergyEfficiency(type, dataSize),
            timeComplexity: this.getTimeComplexity(type),
            spaceComplexity: this.getSpaceComplexity(type),
            estimatedEnergy: this.estimateEnergyUsage(type, dataSize)
        };
    }

    /**
     * Generate search algorithms with API booster integration
     */
    generateSearchAlgorithm(type = 'binary', dataSize = 10000) {
        const algorithms = {
            binary: this.generateBinarySearch(dataSize),
            linear: this.generateLinearSearch(dataSize),
            interpolation: this.generateInterpolationSearch(dataSize),
            exponential: this.generateExponentialSearch(dataSize),
            fibonacci: this.generateFibonacciSearch(dataSize)
        };

        return {
            algorithm: algorithms[type] || algorithms.binary,
            type,
            energyEfficiency: this.calculateEnergyEfficiency(type, dataSize),
            timeComplexity: this.getTimeComplexity(type),
            spaceComplexity: this.getSpaceComplexity(type),
            estimatedEnergy: this.estimateEnergyUsage(type, dataSize)
        };
    }

    /**
     * Generate graph algorithms with energy optimization
     */
    generateGraphAlgorithm(type = 'dijkstra', nodeCount = 100) {
        const algorithms = {
            dijkstra: this.generateDijkstra(nodeCount),
            astar: this.generateAStar(nodeCount),
            bellmanford: this.generateBellmanFord(nodeCount),
            floydwarshall: this.generateFloydWarshall(nodeCount),
            prim: this.generatePrim(nodeCount),
            kruskal: this.generateKruskal(nodeCount)
        };

        return {
            algorithm: algorithms[type] || algorithms.dijkstra,
            type,
            energyEfficiency: this.calculateEnergyEfficiency(type, nodeCount),
            timeComplexity: this.getTimeComplexity(type),
            spaceComplexity: this.getSpaceComplexity(type),
            estimatedEnergy: this.estimateEnergyUsage(type, nodeCount)
        };
    }

    /**
     * Generate machine learning algorithms with energy optimization
     */
    generateMLAlgorithm(type = 'linear-regression', dataSize = 1000) {
        const algorithms = {
            'linear-regression': this.generateLinearRegression(dataSize),
            'logistic-regression': this.generateLogisticRegression(dataSize),
            'decision-tree': this.generateDecisionTree(dataSize),
            'random-forest': this.generateRandomForest(dataSize),
            'neural-network': this.generateNeuralNetwork(dataSize),
            'k-means': this.generateKMeans(dataSize)
        };

        return {
            algorithm: algorithms[type] || algorithms['linear-regression'],
            type,
            energyEfficiency: this.calculateEnergyEfficiency(type, dataSize),
            timeComplexity: this.getTimeComplexity(type),
            spaceComplexity: this.getSpaceComplexity(type),
            estimatedEnergy: this.estimateEnergyUsage(type, dataSize)
        };
    }

    // QuickSort implementation with energy optimization
    generateQuickSort(dataSize) {
        return `
function quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        // Energy optimization: Use insertion sort for small arrays
        if (high - low < 10) {
            return insertionSort(arr, low, high);
        }
        
        const pivotIndex = partition(arr, low, high);
        
        // Recursive calls with energy monitoring
        if (energyLevel > 20) {
            quickSort(arr, low, pivotIndex - 1);
            quickSort(arr, pivotIndex + 1, high);
        } else {
            // Fallback to iterative approach to save energy
            iterativeQuickSort(arr, low, high);
        }
    }
    return arr;
}

function partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }
    
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}

function insertionSort(arr, low, high) {
    for (let i = low + 1; i <= high; i++) {
        const key = arr[i];
        let j = i - 1;
        
        while (j >= low && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}`;
    }

    // MergeSort implementation with energy optimization
    generateMergeSort(dataSize) {
        return `
function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    
    // Energy optimization: Use insertion sort for small arrays
    if (arr.length < 32) {
        return insertionSort(arr);
    }
    
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    
    return merge(left, right);
}

function merge(left, right) {
    const result = [];
    let leftIndex = 0;
    let rightIndex = 0;
    
    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] <= right[rightIndex]) {
            result.push(left[leftIndex]);
            leftIndex++;
        } else {
            result.push(right[rightIndex]);
            rightIndex++;
        }
    }
    
    return result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
}`;
    }

    // Binary Search implementation
    generateBinarySearch(dataSize) {
        return `
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return -1;
}

// Energy-optimized version with early termination
function binarySearchOptimized(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    let iterations = 0;
    const maxIterations = Math.log2(arr.length) + 1;
    
    while (left <= right && iterations < maxIterations) {
        const mid = Math.floor((left + right) / 2);
        iterations++;
        
        if (arr[mid] === target) {
            return { index: mid, iterations };
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return { index: -1, iterations };
}`;
    }

    // Dijkstra's algorithm implementation
    generateDijkstra(nodeCount) {
        return `
function dijkstra(graph, start) {
    const distances = new Array(nodeCount).fill(Infinity);
    const visited = new Array(nodeCount).fill(false);
    const previous = new Array(nodeCount).fill(null);
    
    distances[start] = 0;
    
    for (let i = 0; i < nodeCount - 1; i++) {
        const u = getMinDistance(distances, visited);
        visited[u] = true;
        
        for (let v = 0; v < nodeCount; v++) {
            if (!visited[v] && graph[u][v] !== 0 && 
                distances[u] !== Infinity && 
                distances[u] + graph[u][v] < distances[v]) {
                distances[v] = distances[u] + graph[u][v];
                previous[v] = u;
            }
        }
    }
    
    return { distances, previous };
}

function getMinDistance(distances, visited) {
    let min = Infinity;
    let minIndex = -1;
    
    for (let v = 0; v < distances.length; v++) {
        if (!visited[v] && distances[v] <= min) {
            min = distances[v];
            minIndex = v;
        }
    }
    
    return minIndex;
}`;
    }

    // Linear Regression implementation
    generateLinearRegression(dataSize) {
        return `
function linearRegression(X, y) {
    const n = X.length;
    const m = X[0].length;
    
    // Initialize weights
    let weights = new Array(m).fill(0);
    let bias = 0;
    const learningRate = 0.01;
    const epochs = 1000;
    
    for (let epoch = 0; epoch < epochs; epoch++) {
        let totalLoss = 0;
        
        for (let i = 0; i < n; i++) {
            const prediction = predict(X[i], weights, bias);
            const error = prediction - y[i];
            totalLoss += error * error;
            
            // Update weights
            for (let j = 0; j < m; j++) {
                weights[j] -= learningRate * error * X[i][j];
            }
            bias -= learningRate * error;
        }
        
        // Early stopping for energy efficiency
        if (totalLoss < 0.001) break;
    }
    
    return { weights, bias };
}

function predict(x, weights, bias) {
    let prediction = bias;
    for (let i = 0; i < x.length; i++) {
        prediction += weights[i] * x[i];
    }
    return prediction;
}`;
    }

    // Energy efficiency calculations
    calculateEnergyEfficiency(algorithmType, dataSize) {
        const efficiencyMap = {
            'quicksort': Math.max(0.8, 1 - (dataSize / 1000000)),
            'mergesort': Math.max(0.85, 1 - (dataSize / 2000000)),
            'heapsort': Math.max(0.75, 1 - (dataSize / 1500000)),
            'binary': Math.max(0.95, 1 - (Math.log2(dataSize) / 100)),
            'linear': Math.max(0.6, 1 - (dataSize / 100000)),
            'dijkstra': Math.max(0.7, 1 - (dataSize / 500000)),
            'linear-regression': Math.max(0.8, 1 - (dataSize / 1000000))
        };
        
        return Math.min(1, efficiencyMap[algorithmType] || 0.5);
    }

    // Time complexity calculations
    getTimeComplexity(algorithmType) {
        const complexityMap = {
            'quicksort': 'O(n log n) average, O(n²) worst',
            'mergesort': 'O(n log n)',
            'heapsort': 'O(n log n)',
            'binary': 'O(log n)',
            'linear': 'O(n)',
            'dijkstra': 'O(V²) or O(E log V)',
            'linear-regression': 'O(nm) per iteration'
        };
        
        return complexityMap[algorithmType] || 'O(n)';
    }

    // Space complexity calculations
    getSpaceComplexity(algorithmType) {
        const complexityMap = {
            'quicksort': 'O(log n)',
            'mergesort': 'O(n)',
            'heapsort': 'O(1)',
            'binary': 'O(1)',
            'linear': 'O(1)',
            'dijkstra': 'O(V)',
            'linear-regression': 'O(m)'
        };
        
        return complexityMap[algorithmType] || 'O(1)';
    }

    // Energy usage estimation
    estimateEnergyUsage(algorithmType, dataSize) {
        const baseEnergy = {
            'quicksort': 0.1,
            'mergesort': 0.12,
            'heapsort': 0.11,
            'binary': 0.01,
            'linear': 0.05,
            'dijkstra': 0.2,
            'linear-regression': 0.15
        };
        
        const energy = baseEnergy[algorithmType] || 0.1;
        const sizeMultiplier = Math.log10(dataSize + 1) / 10;
        
        return Math.round((energy * (1 + sizeMultiplier)) * 100) / 100;
    }

    // Additional algorithm generators
    generateHeapSort(dataSize) {
        return `
function heapSort(arr) {
    const n = arr.length;
    
    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // Extract elements from heap one by one
    for (let i = n - 1; i > 0; i--) {
        [arr[0], arr[i]] = [arr[i], arr[0]];
        heapify(arr, i, 0);
    }
    
    return arr;
}

function heapify(arr, n, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    
    if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        heapify(arr, n, largest);
    }
}`;
    }

    generateRadixSort(dataSize) {
        return `
function radixSort(arr) {
    const max = Math.max(...arr);
    
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
        countingSortByDigit(arr, exp);
    }
    
    return arr;
}

function countingSortByDigit(arr, exp) {
    const n = arr.length;
    const output = new Array(n);
    const count = new Array(10).fill(0);
    
    for (let i = 0; i < n; i++) {
        count[Math.floor(arr[i] / exp) % 10]++;
    }
    
    for (let i = 1; i < 10; i++) {
        count[i] += count[i - 1];
    }
    
    for (let i = n - 1; i >= 0; i--) {
        output[count[Math.floor(arr[i] / exp) % 10] - 1] = arr[i];
        count[Math.floor(arr[i] / exp) % 10]--;
    }
    
    for (let i = 0; i < n; i++) {
        arr[i] = output[i];
    }
}`;
    }

    generateTimSort(dataSize) {
        return `
function timSort(arr) {
    const RUN = 32;
    const n = arr.length;
    
    for (let i = 0; i < n; i += RUN) {
        insertionSort(arr, i, Math.min(i + RUN - 1, n - 1));
    }
    
    for (let size = RUN; size < n; size = 2 * size) {
        for (let left = 0; left < n; left += 2 * size) {
            const mid = left + size - 1;
            const right = Math.min(left + 2 * size - 1, n - 1);
            
            if (mid < right) {
                merge(arr, left, mid, right);
            }
        }
    }
    
    return arr;
}`;
    }

    // Linear Search implementation
    generateLinearSearch(dataSize) {
        return `
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}

// Energy-optimized version with early termination
function linearSearchOptimized(arr, target) {
    let iterations = 0;
    const maxIterations = arr.length;
    
    for (let i = 0; i < arr.length && iterations < maxIterations; i++) {
        iterations++;
        
        if (arr[i] === target) {
            return { index: i, iterations };
        }
        
        // Energy check
        if (energyLevel < 10) {
            console.warn('Energy level critical, terminating search');
            return { index: -1, iterations, terminated: true };
        }
    }
    
    return { index: -1, iterations };
}`;
    }

    // Additional search algorithms
    generateInterpolationSearch(dataSize) {
        return `
function interpolationSearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right && target >= arr[left] && target <= arr[right]) {
        if (left === right) {
            return arr[left] === target ? left : -1;
        }
        
        const pos = left + Math.floor(((target - arr[left]) * (right - left)) / (arr[right] - arr[left]));
        
        if (arr[pos] === target) {
            return pos;
        } else if (arr[pos] < target) {
            left = pos + 1;
        } else {
            right = pos - 1;
        }
    }
    
    return -1;
}`;
    }

    generateExponentialSearch(dataSize) {
        return `
function exponentialSearch(arr, target) {
    if (arr[0] === target) return 0;
    
    let i = 1;
    while (i < arr.length && arr[i] <= target) {
        i *= 2;
    }
    
    return binarySearch(arr, target, Math.floor(i / 2), Math.min(i, arr.length - 1));
}`;
    }

    generateFibonacciSearch(dataSize) {
        return `
function fibonacciSearch(arr, target) {
    const n = arr.length;
    let fibMMm2 = 0;
    let fibMMm1 = 1;
    let fibM = fibMMm2 + fibMMm1;
    
    while (fibM < n) {
        fibMMm2 = fibMMm1;
        fibMMm1 = fibM;
        fibM = fibMMm2 + fibMMm1;
    }
    
    let offset = -1;
    
    while (fibM > 1) {
        const i = Math.min(offset + fibMMm2, n - 1);
        
        if (arr[i] < target) {
            fibM = fibMMm1;
            fibMMm1 = fibMMm2;
            fibMMm2 = fibM - fibMMm1;
            offset = i;
        } else if (arr[i] > target) {
            fibM = fibMMm2;
            fibMMm1 = fibMMm1 - fibMMm2;
            fibMMm2 = fibM - fibMMm1;
        } else {
            return i;
        }
    }
    
    if (fibMMm1 && arr[offset + 1] === target) {
        return offset + 1;
    }
    
    return -1;
}`;
    }

    // Additional graph algorithms
    generateAStar(nodeCount) {
        return `
function aStar(graph, start, goal, heuristic) {
    const openSet = [start];
    const cameFrom = new Map();
    const gScore = new Map();
    const fScore = new Map();
    
    gScore.set(start, 0);
    fScore.set(start, heuristic(start, goal));
    
    while (openSet.length > 0) {
        const current = openSet.reduce((min, node) => 
            fScore.get(node) < fScore.get(min) ? node : min
        );
        
        if (current === goal) {
            return reconstructPath(cameFrom, current);
        }
        
        openSet.splice(openSet.indexOf(current), 1);
        
        for (const neighbor of graph[current]) {
            const tentativeGScore = gScore.get(current) + graph[current][neighbor];
            
            if (!gScore.has(neighbor) || tentativeGScore < gScore.get(neighbor)) {
                cameFrom.set(neighbor, current);
                gScore.set(neighbor, tentativeGScore);
                fScore.set(neighbor, tentativeGScore + heuristic(neighbor, goal));
                
                if (!openSet.includes(neighbor)) {
                    openSet.push(neighbor);
                }
            }
        }
    }
    
    return null;
}`;
    }

    generateBellmanFord(nodeCount) {
        return `
function bellmanFord(graph, start) {
    const distances = new Array(nodeCount).fill(Infinity);
    const previous = new Array(nodeCount).fill(null);
    
    distances[start] = 0;
    
    for (let i = 0; i < nodeCount - 1; i++) {
        for (const [u, v, weight] of graph.edges) {
            if (distances[u] !== Infinity && distances[u] + weight < distances[v]) {
                distances[v] = distances[u] + weight;
                previous[v] = u;
            }
        }
    }
    
    // Check for negative cycles
    for (const [u, v, weight] of graph.edges) {
        if (distances[u] !== Infinity && distances[u] + weight < distances[v]) {
            throw new Error('Negative cycle detected');
        }
    }
    
    return { distances, previous };
}`;
    }

    generateFloydWarshall(nodeCount) {
        return `
function floydWarshall(graph) {
    const n = graph.length;
    const dist = Array(n).fill().map(() => Array(n).fill(Infinity));
    
    // Initialize distances
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (i === j) {
                dist[i][j] = 0;
            } else if (graph[i][j] !== 0) {
                dist[i][j] = graph[i][j];
            }
        }
    }
    
    // Floyd-Warshall algorithm
    for (let k = 0; k < n; k++) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }
    
    return dist;
}`;
    }

    generatePrim(nodeCount) {
        return `
function prim(graph) {
    const n = graph.length;
    const parent = new Array(n).fill(-1);
    const key = new Array(n).fill(Infinity);
    const mstSet = new Array(n).fill(false);
    
    key[0] = 0;
    
    for (let count = 0; count < n - 1; count++) {
        const u = getMinKey(key, mstSet);
        mstSet[u] = true;
        
        for (let v = 0; v < n; v++) {
            if (graph[u][v] && !mstSet[v] && graph[u][v] < key[v]) {
                parent[v] = u;
                key[v] = graph[u][v];
            }
        }
    }
    
    return parent;
}`;
    }

    generateKruskal(nodeCount) {
        return `
function kruskal(graph) {
    const edges = [];
    const n = graph.length;
    
    // Extract all edges
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            if (graph[i][j] !== 0) {
                edges.push([i, j, graph[i][j]]);
            }
        }
    }
    
    // Sort edges by weight
    edges.sort((a, b) => a[2] - b[2]);
    
    const parent = Array(n).fill().map((_, i) => i);
    const mst = [];
    
    for (const [u, v, weight] of edges) {
        if (find(parent, u) !== find(parent, v)) {
            mst.push([u, v, weight]);
            union(parent, u, v);
        }
    }
    
    return mst;
}

function find(parent, i) {
    if (parent[i] !== i) {
        parent[i] = find(parent, parent[i]);
    }
    return parent[i];
}

function union(parent, x, y) {
    const px = find(parent, x);
    const py = find(parent, y);
    parent[px] = py;
}`;
    }

    // Additional ML algorithms
    generateLogisticRegression(dataSize) {
        return `
function logisticRegression(X, y, learningRate = 0.01, epochs = 1000) {
    const n = X.length;
    const m = X[0].length;
    
    let weights = new Array(m).fill(0);
    let bias = 0;
    
    for (let epoch = 0; epoch < epochs; epoch++) {
        let totalLoss = 0;
        
        for (let i = 0; i < n; i++) {
            const z = predict(X[i], weights, bias);
            const prediction = sigmoid(z);
            const error = prediction - y[i];
            totalLoss += crossEntropyLoss(prediction, y[i]);
            
            // Update weights
            for (let j = 0; j < m; j++) {
                weights[j] -= learningRate * error * X[i][j];
            }
            bias -= learningRate * error;
        }
        
        if (totalLoss < 0.001) break;
    }
    
    return { weights, bias };
}

function sigmoid(z) {
    return 1 / (1 + Math.exp(-z));
}

function crossEntropyLoss(prediction, actual) {
    return -(actual * Math.log(prediction) + (1 - actual) * Math.log(1 - prediction));
}`;
    }

    generateDecisionTree(dataSize) {
        return `
function decisionTree(X, y, maxDepth = 10) {
    return buildTree(X, y, 0, maxDepth);
}

function buildTree(X, y, depth, maxDepth) {
    if (depth >= maxDepth || isPure(y)) {
        return { prediction: majorityClass(y), isLeaf: true };
    }
    
    const bestSplit = findBestSplit(X, y);
    
    if (bestSplit.gain <= 0) {
        return { prediction: majorityClass(y), isLeaf: true };
    }
    
    const { feature, threshold } = bestSplit;
    const { leftX, leftY, rightX, rightY } = splitData(X, y, feature, threshold);
    
    return {
        feature,
        threshold,
        left: buildTree(leftX, leftY, depth + 1, maxDepth),
        right: buildTree(rightX, rightY, depth + 1, maxDepth),
        isLeaf: false
    };
}

function findBestSplit(X, y) {
    let bestGain = 0;
    let bestFeature = 0;
    let bestThreshold = 0;
    
    for (let feature = 0; feature < X[0].length; feature++) {
        const values = X.map(row => row[feature]).sort((a, b) => a - b);
        
        for (let i = 0; i < values.length - 1; i++) {
            const threshold = (values[i] + values[i + 1]) / 2;
            const gain = informationGain(y, X, feature, threshold);
            
            if (gain > bestGain) {
                bestGain = gain;
                bestFeature = feature;
                bestThreshold = threshold;
            }
        }
    }
    
    return { gain: bestGain, feature: bestFeature, threshold: bestThreshold };
}`;
    }

    generateRandomForest(dataSize) {
        return `
function randomForest(X, y, nTrees = 100, maxDepth = 10) {
    const trees = [];
    
    for (let i = 0; i < nTrees; i++) {
        const { bootstrapX, bootstrapY } = bootstrapSample(X, y);
        const tree = decisionTree(bootstrapX, bootstrapY, maxDepth);
        trees.push(tree);
    }
    
    return trees;
}

function predictRandomForest(trees, x) {
    const predictions = trees.map(tree => predictTree(tree, x));
    return majorityVote(predictions);
}`;
    }

    generateNeuralNetwork(dataSize) {
        return `
function neuralNetwork(X, y, hiddenLayers = [64, 32], learningRate = 0.01, epochs = 1000) {
    const inputSize = X[0].length;
    const outputSize = 1;
    
    // Initialize weights
    const weights = [];
    const biases = [];
    
    let prevSize = inputSize;
    for (const layerSize of hiddenLayers) {
        weights.push(initializeWeights(prevSize, layerSize));
        biases.push(new Array(layerSize).fill(0));
        prevSize = layerSize;
    }
    weights.push(initializeWeights(prevSize, outputSize));
    biases.push(new Array(outputSize).fill(0));
    
    // Training
    for (let epoch = 0; epoch < epochs; epoch++) {
        for (let i = 0; i < X.length; i++) {
            const { activations, zs } = forwardPass(X[i], weights, biases);
            const gradients = backpropagate(activations, zs, y[i], weights);
            
            // Update weights and biases
            for (let layer = 0; layer < weights.length; layer++) {
                for (let j = 0; j < weights[layer].length; j++) {
                    for (let k = 0; k < weights[layer][j].length; k++) {
                        weights[layer][j][k] -= learningRate * gradients.weights[layer][j][k];
                    }
                }
                for (let j = 0; j < biases[layer].length; j++) {
                    biases[layer][j] -= learningRate * gradients.biases[layer][j];
                }
            }
        }
    }
    
    return { weights, biases };
}`;
    }

    generateKMeans(dataSize) {
        return `
function kMeans(X, k, maxIterations = 100) {
    const n = X.length;
    const m = X[0].length;
    
    // Initialize centroids randomly
    let centroids = [];
    for (let i = 0; i < k; i++) {
        const centroid = [];
        for (let j = 0; j < m; j++) {
            centroid.push(Math.random() * 10);
        }
        centroids.push(centroid);
    }
    
    let assignments = new Array(n).fill(0);
    
    for (let iteration = 0; iteration < maxIterations; iteration++) {
        // Assign points to closest centroid
        for (let i = 0; i < n; i++) {
            let minDistance = Infinity;
            let closestCentroid = 0;
            
            for (let j = 0; j < k; j++) {
                const distance = euclideanDistance(X[i], centroids[j]);
                if (distance < minDistance) {
                    minDistance = distance;
                    closestCentroid = j;
                }
            }
            assignments[i] = closestCentroid;
        }
        
        // Update centroids
        const newCentroids = Array(k).fill().map(() => new Array(m).fill(0));
        const counts = new Array(k).fill(0);
        
        for (let i = 0; i < n; i++) {
            const cluster = assignments[i];
            for (let j = 0; j < m; j++) {
                newCentroids[cluster][j] += X[i][j];
            }
            counts[cluster]++;
        }
        
        for (let i = 0; i < k; i++) {
            for (let j = 0; j < m; j++) {
                newCentroids[i][j] /= counts[i] || 1;
            }
        }
        
        centroids = newCentroids;
    }
    
    return { centroids, assignments };
}`;
    }

    // Utility functions
    isPure(y) {
        return new Set(y).size === 1;
    }

    majorityClass(y) {
        const counts = {};
        for (const label of y) {
            counts[label] = (counts[label] || 0) + 1;
        }
        return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
    }

    informationGain(y, X, feature, threshold) {
        const parentEntropy = entropy(y);
        const { leftY, rightY } = splitData(X, y, feature, threshold);
        
        const leftWeight = leftY.length / y.length;
        const rightWeight = rightY.length / y.length;
        
        const weightedEntropy = leftWeight * entropy(leftY) + rightWeight * entropy(rightY);
        
        return parentEntropy - weightedEntropy;
    }

    entropy(y) {
        const counts = {};
        for (const label of y) {
            counts[label] = (counts[label] || 0) + 1;
        }
        
        let entropy = 0;
        for (const count of Object.values(counts)) {
            const p = count / y.length;
            entropy -= p * Math.log2(p);
        }
        
        return entropy;
    }

    splitData(X, y, feature, threshold) {
        const leftX = [];
        const leftY = [];
        const rightX = [];
        const rightY = [];
        
        for (let i = 0; i < X.length; i++) {
            if (X[i][feature] <= threshold) {
                leftX.push(X[i]);
                leftY.push(y[i]);
            } else {
                rightX.push(X[i]);
                rightY.push(y[i]);
            }
        }
        
        return { leftX, leftY, rightX, rightY };
    }

    euclideanDistance(a, b) {
        let sum = 0;
        for (let i = 0; i < a.length; i++) {
            sum += Math.pow(a[i] - b[i], 2);
        }
        return Math.sqrt(sum);
    }

    initializeWeights(inputSize, outputSize) {
        const weights = [];
        for (let i = 0; i < outputSize; i++) {
            const row = [];
            for (let j = 0; j < inputSize; j++) {
                row.push((Math.random() - 0.5) * 2);
            }
            weights.push(row);
        }
        return weights;
    }
}

module.exports = AlgorithmGenerator;