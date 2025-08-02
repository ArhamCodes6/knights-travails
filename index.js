// Knight class to represent a position on the chessboard
class Knight {
    constructor(x, y, path = []) {
        this.x = x;
        this.y = y;
        this.path = [...path, [x, y]]; // Track the path taken to reach this position
    }

    // Get all possible knight moves from current position
    getPossibleMoves() {
        // Knight moves in L-shape: 2 squares in one direction, 1 in perpendicular
        const moveOffsets = [
            [2, 1], [2, -1], [-2, 1], [-2, -1],
            [1, 2], [1, -2], [-1, 2], [-1, -2]
        ];

        const possibleMoves = [];

        for (const [dx, dy] of moveOffsets) {
            const newX = this.x + dx;
            const newY = this.y + dy;

            // Check if the move is within the board bounds (0-7 for standard chessboard)
            if (this.isValidPosition(newX, newY)) {
                possibleMoves.push(new Knight(newX, newY, this.path));
            }
        }

        return possibleMoves;
    }

    // Check if position is valid (within 8x8 chessboard)
    isValidPosition(x, y) {
        return x >= 0 && x < 8 && y >= 0 && y < 8;
    }

    // Check if this knight is at the target position
    isAtTarget(targetX, targetY) {
        return this.x === targetX && this.y === targetY;
    }

    // Get position as string for easy comparison
    getPositionKey() {
        return `${this.x},${this.y}`;
    }
}

// Main function to find shortest path for knight moves
function knightMoves(start, end) {
    const [startX, startY] = start;
    const [endX, endY] = end;

    // Validate input positions
    if (!isValidBoardPosition(startX, startY) || !isValidBoardPosition(endX, endY)) {
        throw new Error("Invalid board position. Positions must be between [0,0] and [7,7]");
    }

    // If start and end are the same, return just the starting position
    if (startX === endX && startY === endY) {
        console.log("You made it in 0 moves! Here's your path:");
        console.log(`  [${startX},${startY}]`);
        return [[startX, startY]];
    }

    // BFS to find shortest path
    const queue = [new Knight(startX, startY)];
    const visited = new Set();
    visited.add(`${startX},${startY}`);

    while (queue.length > 0) {
        const currentKnight = queue.shift();

        // Check if we've reached the target
        if (currentKnight.isAtTarget(endX, endY)) {
            const path = currentKnight.path;
            const moves = path.length - 1;
            
            // Output the result in the specified format
            console.log(`You made it in ${moves} moves! Here's your path:`);
            path.forEach(position => {
                console.log(`  [${position[0]},${position[1]}]`);
            });
            
            return path;
        }

        // Explore all possible moves from current position
        const possibleMoves = currentKnight.getPossibleMoves();
        
        for (const nextKnight of possibleMoves) {
            const positionKey = nextKnight.getPositionKey();
            
            // Only visit positions we haven't been to before
            if (!visited.has(positionKey)) {
                visited.add(positionKey);
                queue.push(nextKnight);
            }
        }
    }

    // This should never happen if the algorithm is correct
    throw new Error("No path found (this shouldn't happen on a valid chessboard)");
}

// Helper function to validate board positions
function isValidBoardPosition(x, y) {
    return x >= 0 && x < 8 && y >= 0 && y < 8;
}

// Helper function to visualize the chessboard with the path
function visualizePath(path) {
    console.log("\nChessboard visualization (K = knight position, * = path):");
    
    // Create 8x8 board
    const board = Array(8).fill().map(() => Array(8).fill('.'));
    
    // Mark the path
    path.forEach((position, index) => {
        const [x, y] = position;
        if (index === 0) {
            board[y][x] = 'S'; // Start
        } else if (index === path.length - 1) {
            board[y][x] = 'E'; // End
        } else {
            board[y][x] = '*'; // Path
        }
    });
    
    // Print board with coordinates
    console.log('   0 1 2 3 4 5 6 7');
    for (let y = 0; y < 8; y++) {
        console.log(`${y}  ${board[y].join(' ')}`);
    }
    console.log('   (S=Start, E=End, *=Path)\n');
}

// Function to test multiple scenarios
function runTests() {
    console.log("=== KNIGHT MOVES TESTING ===\n");

    const testCases = [
        { start: [0, 0], end: [1, 2], description: "Simple 1-move case" },
        { start: [0, 0], end: [3, 3], description: "Example from prompt" },
        { start: [3, 3], end: [0, 0], description: "Reverse of previous" },
        { start: [0, 0], end: [7, 7], description: "Corner to corner" },
        { start: [3, 3], end: [4, 3], description: "Example from prompt output" },
        { start: [0, 0], end: [0, 0], description: "Same position" },
        { start: [1, 1], end: [6, 6], description: "Another diagonal" },
        { start: [7, 0], end: [0, 7], description: "Opposite corners" }
    ];

    testCases.forEach((testCase, index) => {
        console.log(`Test ${index + 1}: ${testCase.description}`);
        console.log(`knightMoves([${testCase.start[0]},${testCase.start[1]}], [${testCase.end[0]},${testCase.end[1]}])`);
        
        try {
            const result = knightMoves(testCase.start, testCase.end);
            visualizePath(result);
        } catch (error) {
            console.log(`Error: ${error.message}\n`);
        }
        
        console.log("-".repeat(50) + "\n");
    });
}

// Function to demonstrate algorithm efficiency
function demonstrateAlgorithm() {
    console.log("=== ALGORITHM DEMONSTRATION ===\n");
    
    console.log("Why BFS (Breadth-First Search)?");
    console.log("1. BFS explores all positions at distance 1, then distance 2, etc.");
    console.log("2. The first time we reach the target, we've found the shortest path");
    console.log("3. This guarantees the minimum number of moves\n");
    
    console.log("Knight Move Rules:");
    console.log("- Knight moves in L-shape: 2 squares in one direction, 1 in perpendicular");
    console.log("- 8 possible moves from any position (if within board bounds)");
    console.log("- Standard chessboard is 8x8 (positions [0,0] to [7,7])\n");
    
    console.log("Data Structures Used:");
    console.log("- Queue: For BFS traversal (FIFO - First In, First Out)");
    console.log("- Set: To track visited positions and avoid cycles");
    console.log("- Knight class: To store position and path history\n");
}

// Interactive function to get custom input (for demonstration)
function findCustomPath() {
    console.log("=== CUSTOM PATH FINDER ===\n");
    
    // Example of how you might use the function programmatically
    const customTests = [
        [[2, 1], [4, 5]],
        [[0, 7], [7, 0]],
        [[3, 2], [5, 6]]
    ];
    
    customTests.forEach((test, index) => {
        console.log(`Custom test ${index + 1}:`);
        const path = knightMoves(test[0], test[1]);
        console.log(`Returned path: ${JSON.stringify(path)}\n`);
    });
}

// Run all demonstrations
console.log("KNIGHT MOVES - SHORTEST PATH SOLVER");
console.log("===================================\n");

demonstrateAlgorithm();
runTests();
findCustomPath();

// Export the main function for use in other modules
// (if using in Node.js environment)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { knightMoves, visualizePath };
}