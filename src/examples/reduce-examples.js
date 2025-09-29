// ============================================
// REDUCE FUNCTION IN-DEPTH EXPLANATION
// ============================================

console.log('=== REDUCE FUNCTION DEEP DIVE ===\n');

// ============================================
// 1. BASIC SYNTAX AND PARAMETERS
// ============================================

/*
Array.prototype.reduce(callback, initialValue)

callback function receives 4 parameters:
1. accumulator (acc) - The accumulated result from previous iterations
2. currentValue (current) - The current element being processed
3. currentIndex (index) - The index of current element (optional)
4. array - The original array being reduced (optional)
*/

// ============================================
// 2. SIMPLE EXAMPLES FROM YOUR CINEMA CODE
// ============================================

// From your BookingSummary component - calculating total price
const selectedSeats = [
    { id: 'A1', price: 25, type: 'vip' },
    { id: 'A2', price: 25, type: 'vip' },
    { id: 'B5', price: 15, type: 'premium' },
    { id: 'C7', price: 10, type: 'standard' }
];

console.log('2. CINEMA BOOKING EXAMPLES:');
console.log('Selected seats:', selectedSeats);

// Your current code: const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
const totalPrice = selectedSeats.reduce((accumulator, currentSeat) => {
    console.log(`Processing seat ${currentSeat.id}: ${accumulator} + ${currentSeat.price} = ${accumulator + currentSeat.price}`);
    return accumulator + currentSeat.price;
}, 0);

console.log(`Total price: $${totalPrice}\n`);

// ============================================
// 3. STEP-BY-STEP EXECUTION BREAKDOWN
// ============================================

console.log('3. STEP-BY-STEP EXECUTION:');
const numbers = [1, 2, 3, 4, 5];

const sum = numbers.reduce((acc, current, index, array) => {
    console.log(`Step ${index + 1}:`);
    console.log(`  Accumulator: ${acc}`);
    console.log(`  Current Value: ${current}`);
    console.log(`  Current Index: ${index}`);
    console.log(`  Array Length: ${array.length}`);
    console.log(`  Result: ${acc + current}`);
    console.log('  ---');
    return acc + current;
}, 0);

console.log(`Final sum: ${sum}\n`);

// ============================================
// 4. GROUPING DATA (Like your cinema seats by row)
// ============================================

console.log('4. GROUPING DATA (Cinema seats by row):');

const allSeats = [
    { id: 'A1', row: 'A', number: 1, price: 25 },
    { id: 'A2', row: 'A', number: 2, price: 25 },
    { id: 'B1', row: 'B', number: 1, price: 15 },
    { id: 'B2', row: 'B', number: 2, price: 15 },
    { id: 'C1', row: 'C', number: 1, price: 10 }
];

// This is similar to your CinemaGrid grouping logic
const seatsByRow = allSeats.reduce((accumulator, seat) => {
    console.log(`Processing seat: ${seat.id} in row ${seat.row}`);
    
    // If this row doesn't exist in accumulator, create it
    if (!accumulator[seat.row]) {
        accumulator[seat.row] = [];
        console.log(`  Created new row: ${seat.row}`);
    }
    
    // Add seat to the row
    accumulator[seat.row].push(seat);
    console.log(`  Added seat to row ${seat.row}:`, accumulator[seat.row]);
    
    return accumulator;
}, {}); // Start with empty object

console.log('Final grouping:', seatsByRow);
console.log('');

// ============================================
// 5. DIFFERENT RETURN TYPES
// ============================================

console.log('5. DIFFERENT RETURN TYPES:');

// Returning a number (sum)
const sumExample = [1, 2, 3, 4].reduce((acc, num) => acc + num, 0);
console.log('Sum (number):', sumExample);

// Returning a string (concatenation)
const stringExample = ['Hello', ' ', 'World', '!'].reduce((acc, str) => acc + str, '');
console.log('String:', stringExample);

// Returning an array (filtering + mapping combined)
const arrayExample = [1, 2, 3, 4, 5].reduce((acc, num) => {
    if (num % 2 === 0) {
        acc.push(num * 2); // Double even numbers
    }
    return acc;
}, []);
console.log('Array (doubled evens):', arrayExample);

// Returning an object (counting occurrences)
const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
const fruitCount = fruits.reduce((acc, fruit) => {
    acc[fruit] = (acc[fruit] || 0) + 1;
    return acc;
}, {});
console.log('Object (fruit count):', fruitCount);
console.log('');

// ============================================
// 6. ADVANCED EXAMPLES
// ============================================

console.log('6. ADVANCED EXAMPLES:');

// Flattening nested arrays
const nestedArrays = [[1, 2], [3, 4], [5, 6]];
const flattened = nestedArrays.reduce((acc, current) => acc.concat(current), []);
console.log('Flattened arrays:', flattened);

// Finding max value with details
const products = [
    { name: 'VIP Seat', price: 25 },
    { name: 'Premium Seat', price: 15 },
    { name: 'Standard Seat', price: 10 }
];

const mostExpensive = products.reduce((acc, product) => {
    return product.price > acc.price ? product : acc;
}, products[0]);
console.log('Most expensive:', mostExpensive);

// Creating a lookup table
const seatLookup = allSeats.reduce((acc, seat) => {
    acc[seat.id] = seat;
    return acc;
}, {});
console.log('Seat lookup table:', seatLookup);
console.log('');

// ============================================
// 7. COMMON PATTERNS AND PITFALLS
// ============================================

console.log('7. COMMON PATTERNS:');

// Pattern 1: Always return the accumulator
const correctPattern = [1, 2, 3].reduce((acc, num) => {
    acc.push(num * 2);
    return acc; // ✅ Always return
}, []);
console.log('Correct pattern:', correctPattern);

// Pattern 2: Immutable updates (good practice)
const immutableUpdate = [1, 2, 3].reduce((acc, num) => {
    return [...acc, num * 2]; // ✅ Create new array
}, []);
console.log('Immutable update:', immutableUpdate);

// Pattern 3: Conditional accumulation
const conditionalAccum = [1, 2, 3, 4, 5].reduce((acc, num) => {
    return num > 3 ? acc + num : acc; // Only add if > 3
}, 0);
console.log('Conditional sum (>3):', conditionalAccum);
console.log('');

// ============================================
// 8. PERFORMANCE CONSIDERATIONS
// ============================================

console.log('8. PERFORMANCE NOTES:');
console.log('- reduce() creates a single result, more memory efficient than chaining');
console.log('- For simple operations, forEach might be more readable');
console.log('- Use reduce when you need to transform array into different data type');
console.log('- Initial value prevents errors with empty arrays');
console.log('');

// ============================================
// 9. REAL-WORLD CINEMA APP EXAMPLES
// ============================================

console.log('9. CINEMA APP SPECIFIC EXAMPLES:');

// Calculate revenue by seat type
const revenueByType = selectedSeats.reduce((acc, seat) => {
    acc[seat.type] = (acc[seat.type] || 0) + seat.price;
    return acc;
}, {});
console.log('Revenue by seat type:', revenueByType);

// Get booking summary
const bookingSummary = selectedSeats.reduce((acc, seat) => {
    acc.totalSeats++;
    acc.totalRevenue += seat.price;
    acc.seatTypes[seat.type] = (acc.seatTypes[seat.type] || 0) + 1;
    return acc;
}, {
    totalSeats: 0,
    totalRevenue: 0,
    seatTypes: {}
});
console.log('Booking summary:', bookingSummary);

// Create seat grid data structure
const seatGrid = allSeats.reduce((acc, seat) => {
    if (!acc[seat.row]) {
        acc[seat.row] = {};
    }
    acc[seat.row][seat.number] = seat;
    return acc;
}, {});
console.log('Seat grid structure:', seatGrid);