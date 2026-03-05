// 1️ What recursion really is (no code first)
// 2️ How recursion shrinks problems
// 3️ Recursion tree visualization
// 4️ How merge sort uses recursion
// 5️ Implement merge sort step-by-step
// 6️ Final test

// First Principles: What Is Recursion?
// Recursion is simply:
// A function solving a problem by calling itself on a smaller version of the same problem.

// Every recursive algorithm must have 2 steps 
// 1 base case to avoid the infinite loop 
// if n == 0 stop 

// Recursive Step
// Reduce the problem.
// problem(n) -> problem(n-1)


//  Recursion Tree (Visualization) - we draw it like a tree 
// sum(5)
//  |
// sum(4)
//  |
// sum(3)
//  |
// sum(2)
//  |
// sum(1)

// Why Recursion Is Perfect for Merge Sort
// Remember merge sort idea:
// split array
// sort left
// sort right
// merge

// Ex:
// sort([8,3,5,4])
// spilt : [8,3]    [5,4]
// sort([8,3])
// sort([5,4]) Each call repeats the same logic. That’s recursion.

// [8,3,5,4]
//       |
//    split
//   /      \
// [8,3]    [5,4]
//   |        |
// split    split
//  / \      / \
// [8][3]  [5][4]

// Why merge sort uses recursion
// Sorting a big array can be solved by sorting smaller arrays using the exact same rule.
// Sorting [8,3,5,4] or 
// [8,3]
// [5,4] both use the same logic. That’s recursion.

// merge sort code 
function mergeSort(arr) {
   if (arr.length <= 1) {
      return arr;
   }

   const mid = Math.floor(arr.lenght / 2);

   const left = arr.slice(0, mid);
   const right = arr.slice(mid);

   return merge(mergeSort(left), mergeSort(right));
}

// Big intution rule :
// Whenever you see an algorithm that:
// 	1.	Divides the problem in half repeatedly
// 	2.	Processes all elements at each level

// Your brain should immediately think of 
//    O(n log n)

//    This pattern appears in:
// 	•	Merge Sort
// 	•	Balanced Quick Sort
// 	•	Heap Sort
// 	•	Many divide-and-conquer algorithms

// Before writing merge sort code, you must understand how recursion actually runs in memory (the recursion stack).
// This is where many people finally say “Oh now I get it.
// Perfect. Let’s visualize exactly how recursion runs inside the computer using a stack. This will make merge sort finally click.

// Ex: [8, 3, 5, 4]
// Think of recursion like a stack of plates.
// Every function call is a new plate added on top.

// We now understand:

// • Big-O intuition
// • Linear vs logarithmic growth
// • Binary search deeply
// • Recursion intuition
// • Merge sort mechanics
// • Why merge sort is O(n log n)

// That’s a very strong algorithm foundation.
