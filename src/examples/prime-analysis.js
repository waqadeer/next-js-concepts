// ============================================
// PRIME NUMBER ALGORITHMS - INTERVIEW SOLUTIONS
// ============================================

console.log('=== PRIME NUMBER DEEP DIVE ===\n');

// ============================================
// 1. YOUR SOLUTION - OPTIMIZED TRIAL DIVISION
// ============================================

console.log('1. YOUR SOLUTION (Optimized Trial Division):');

const primeNumber = (num) => {
  console.log(`\nChecking if ${num} is prime:`);
  
  // Step 1: Handle edge cases
  if (num <= 1) {
    console.log(`  ${num} <= 1, so NOT prime (by definition)`);
    return false;
  }
  
  // Step 2: Check divisors from 2 to √num
  const sqrt = Math.sqrt(num);
  console.log(`  Need to check divisors from 2 to √${num} ≈ ${sqrt.toFixed(2)}`);
  
  for (let i = 2; i <= sqrt; i++) {
    console.log(`  Checking ${num} % ${i} = ${num % i}`);
    if (num % i === 0) {
      console.log(`  Found divisor ${i}! ${num} = ${i} × ${num/i} → NOT PRIME`);
      return false;
    }
  }
  
  console.log(`  No divisors found → ${num} IS PRIME`);
  return true;
};

// Test your function
console.log('Testing your function:');
[2, 3, 4, 11, 15, 17, 25, 29].forEach(num => {
  const result = primeNumber(num);
  console.log(`${num}: ${result ? 'PRIME' : 'NOT PRIME'}\n`);
});

// ============================================
// 2. BASIC TRIAL DIVISION (Inefficient)
// ============================================

console.log('\n2. BASIC TRIAL DIVISION (Interview Starting Point):');

const isPrimeBasic = (num) => {
  if (num <= 1) return false;
  
  // Check ALL numbers from 2 to num-1 (inefficient!)
  for (let i = 2; i < num; i++) {
    if (num % i === 0) return false;
  }
  return true;
};

console.log('Basic method - checks ALL divisors (slow for large numbers)');
console.log('isPrimeBasic(11):', isPrimeBasic(99));
console.log('Time complexity: O(n)');

// ============================================
// 3. OPTIMIZED VERSIONS (Interview Improvements)
// ============================================

console.log('\n3. INTERVIEW OPTIMIZATIONS:');

// Optimization 1: Check even numbers separately
const isPrimeOptimized1 = (num) => {
  if (num <= 1) return false;
  if (num === 2) return true;  // 2 is the only even prime
  if (num % 2 === 0) return false;  // All other even numbers are not prime
  
  // Only check odd divisors
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
};

console.log('Optimization 1: Skip even numbers (except 2)');
console.log('isPrimeOptimized1(17):', isPrimeOptimized1(17));

// Optimization 2: Check 2, 3, then 6k±1 pattern
const isPrimeOptimized2 = (num) => {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  
  // All primes > 3 are of the form 6k ± 1
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
};

console.log('Optimization 2: 6k±1 pattern (advanced)');
console.log('isPrimeOptimized2(19):', isPrimeOptimized2(19));

// ============================================
// 4. DIFFERENT APPROACHES FOR INTERVIEWS
// ============================================

console.log('\n4. ALTERNATIVE APPROACHES:');

// Approach A: Recursive Solution
const isPrimeRecursive = (num, divisor = 2) => {
  if (num <= 1) return false;
  if (divisor > Math.sqrt(num)) return true;
  if (num % divisor === 0) return false;
  return isPrimeRecursive(num, divisor + 1);
};

console.log('Recursive approach:');
console.log('isPrimeRecursive(13):', isPrimeRecursive(13));

// Approach B: Using Array Methods (functional style)
const isPrimeFunctional = (num) => {
  if (num <= 1) return false;
  const divisors = Array.from({length: Math.floor(Math.sqrt(num)) - 1}, (_, i) => i + 2);
  return divisors.every(divisor => num % divisor !== 0);
};

console.log('Functional approach (using every):');
console.log('isPrimeFunctional(23):', isPrimeFunctional(23));

// Approach C: Sieve of Eratosthenes (for multiple primes)
const sieveOfEratosthenes = (limit) => {
  const sieve = new Array(limit + 1).fill(true);
  sieve[0] = sieve[1] = false;
  
  for (let i = 2; i * i <= limit; i++) {
    if (sieve[i]) {
      for (let j = i * i; j <= limit; j += i) {
        sieve[j] = false;
      }
    }
  }
  
  return sieve.map((isPrime, num) => isPrime ? num : -1)
              .filter(num => num !== -1);
};

console.log('Sieve of Eratosthenes (find all primes up to n):');
console.log('Primes up to 30:', sieveOfEratosthenes(30));

// ============================================
// 5. PERFORMANCE COMPARISON
// ============================================

console.log('\n5. PERFORMANCE ANALYSIS:');

const testNumber = 982451653; // Large prime number

console.time('Your optimized solution');
const result1 = primeNumber(982451653);
console.timeEnd('Your optimized solution');

console.time('Basic solution');
// Skip basic for large numbers - would take too long
console.timeEnd('Basic solution');

console.log(`Result for ${testNumber}: ${result1 ? 'PRIME' : 'NOT PRIME'}`);

// ============================================
// 6. INTERVIEW COMPLEXITY ANALYSIS
// ============================================

console.log('\n6. TIME & SPACE COMPLEXITY:');
console.log('┌─────────────────────────────┬─────────────────┬─────────────────┐');
console.log('│ Algorithm                   │ Time Complexity │ Space Complexity│');
console.log('├─────────────────────────────┼─────────────────┼─────────────────┤');
console.log('│ Basic Trial Division        │ O(n)           │ O(1)           │');
console.log('│ Your Solution (√n)         │ O(√n)          │ O(1)           │');
console.log('│ Optimized (skip evens)     │ O(√n/2)        │ O(1)           │');
console.log('│ 6k±1 optimization          │ O(√n/3)        │ O(1)           │');
console.log('│ Sieve (multiple primes)    │ O(n log log n) │ O(n)           │');
console.log('└─────────────────────────────┴─────────────────┴─────────────────┘');

// ============================================
// 7. INTERVIEW QUESTIONS & ANSWERS
// ============================================

console.log('\n7. COMMON INTERVIEW FOLLOW-UPS:');
console.log('Q: Why check only up to √n?');
console.log('A: If n = a×b and a > √n, then b < √n. We would have found b already.');
console.log('');
console.log('Q: How to optimize further?');
console.log('A: Skip even numbers (except 2), use 6k±1 pattern, or sieve for ranges.');
console.log('');
console.log('Q: What about negative numbers?');
console.log('A: Prime numbers are defined only for positive integers > 1.');
console.log('');
console.log('Q: Is 1 prime?');
console.log('A: No, by definition. Primes must have exactly two factors: 1 and itself.');

// ============================================
// 8. EDGE CASES TO CONSIDER
// ============================================

console.log('\n8. EDGE CASES:');
const edgeCases = [-5, 0, 1, 2, 3, 4];
edgeCases.forEach(num => {
  console.log(`${num}: ${primeNumber(num) ? 'PRIME' : 'NOT PRIME'}`);
});

console.log('\n=== ANALYSIS COMPLETE ===');