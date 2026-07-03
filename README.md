# Merge Collections - TypeScript

A TypeScript implementation of a function that merges three pre-sorted arrays into one sorted array in **ascending** order **without using any sort function**.

## Problem Statement

Implement the function:

```ts
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

### Constraints:

- `collection_1` is already sorted **descending** (max → min)
- `collection_2` is already sorted **ascending** (min → max)
- `collection_3` is already sorted **ascending** (min → max)
- **You may NOT use** `Array.prototype.sort()`, `sort()`, or any built-in sorting function.

## How the Merge Works

The function uses a **three-pointer technique**:

1. For `collection_1` (which is descending), we start the pointer at the **end** (its smallest value).
2. For `collection_2` and `collection_3`, we start pointers at the **beginning**.
3. At each step, we manually find the smallest value among the three current heads.
4. We append the smallest value to the result and advance the corresponding pointer.

This achieves **O(n)** time complexity where `n` is the total number of elements.

---

## Project Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Run unit tests

```bash
# Run tests once
npm test

# Run tests in watch mode
npm run test:watch
```

### 3. Run example

```bash
npm run build          # Compile TypeScript
node dist/index.js     # Run the compiled example

# Or directly with ts-node
npm run start
```

---

## Project Structure

```
merge-collections-ts/
├── src/
│   ├── merge.ts           # Implementation of merge()
│   ├── merge.test.ts      # Unit tests
│   └── index.ts           # Example usage
├── vitest.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## Example

```ts
const collection_1 = [9, 7, 5, 3, 1];   // descending
const collection_2 = [2, 4, 6, 8];       // ascending
const collection_3 = [0, 10, 11];        // ascending

merge(collection_1, collection_2, collection_3);
// → [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
```

---

## Testing

All tests are written with **Vitest**. The test suite covers:

- Normal merging
- Empty arrays
- Negative numbers
- Duplicates
- Single elements
- Large inputs (200 elements)
- Correct ascending order verification

To run tests:

```bash
npm test
```

---

## Notes

- No `Array.sort()` or equivalent is used in the implementation.
- The algorithm is stable in terms of ordering by value.
- Handles edge cases such as all empty arrays or arrays with only one collection populated.
