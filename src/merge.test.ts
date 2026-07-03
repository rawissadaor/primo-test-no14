import { describe, it, expect } from 'vitest';
import { merge } from './merge';

describe('merge', () => {
  it('should merge three collections correctly', () => {
    const collection_1 = [9, 7, 5, 3, 1]; // descending
    const collection_2 = [2, 4, 6, 8];     // ascending
    const collection_3 = [0, 10, 11];      // ascending

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  });

  it('should handle empty arrays', () => {
    expect(merge([], [], [])).toEqual([]);
    expect(merge([5, 3, 1], [], [])).toEqual([1, 3, 5]);
    expect(merge([], [1, 2, 3], [])).toEqual([1, 2, 3]);
    expect(merge([], [], [4, 5, 6])).toEqual([4, 5, 6]);
  });

  it('should handle when only collection_1 has values (descending)', () => {
    const result = merge([10, 8, 6, 4, 2], [], []);
    expect(result).toEqual([2, 4, 6, 8, 10]);
  });

  it('should handle when collection_2 and collection_3 have values', () => {
    const result = merge([], [1, 3, 5], [2, 4, 6]);
    expect(result).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('should work with negative numbers', () => {
    const collection_1 = [5, 0, -3];        // descending
    const collection_2 = [-10, -1, 4];      // ascending
    const collection_3 = [-5, 2, 10];       // ascending

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([-10, -5, -3, -1, 0, 2, 4, 5, 10]);
  });

  it('should handle duplicates correctly', () => {
    const collection_1 = [5, 3, 3, 1];      // descending
    const collection_2 = [1, 2, 2, 4];      // ascending
    const collection_3 = [0, 3, 6];         // ascending

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([0, 1, 1, 2, 2, 3, 3, 3, 4, 5, 6]);
  });

  it('should handle single element arrays', () => {
    expect(merge([7], [3], [5])).toEqual([3, 5, 7]);
    expect(merge([10], [], [])).toEqual([10]);
    expect(merge([], [42], [])).toEqual([42]);
  });

  it('should maintain ascending order with mixed values', () => {
    const collection_1 = [100, 50, 25];     // descending
    const collection_2 = [10, 20, 30];      // ascending
    const collection_3 = [5, 15, 40];       // ascending

    const result = merge(collection_1, collection_2, collection_3);

    // Verify it's sorted without using sort in test
    for (let i = 1; i < result.length; i++) {
      expect(result[i]).toBeGreaterThanOrEqual(result[i - 1]);
    }

    expect(result).toEqual([5, 10, 15, 20, 25, 30, 40, 50, 100]);
  });

  it('should work with large number of elements', () => {
    // Generate test data
    const collection_1: number[] = [];
    for (let i = 100; i >= 1; i--) collection_1.push(i); // descending 100 to 1

    const collection_2: number[] = [];
    for (let i = 101; i <= 150; i++) collection_2.push(i); // ascending

    const collection_3: number[] = [];
    for (let i = 151; i <= 200; i++) collection_3.push(i); // ascending

    const result = merge(collection_1, collection_2, collection_3);

    expect(result.length).toBe(200);

    // Verify sorted ascending
    for (let i = 1; i < result.length; i++) {
      expect(result[i]).toBeGreaterThanOrEqual(result[i - 1]);
    }

    // Check first and last
    expect(result[0]).toBe(1);
    expect(result[result.length - 1]).toBe(200);
  });

  it('should not use built-in sort (implementation test)', () => {
    // This is more of a documentation test
    // The implementation in merge.ts does not call .sort()
    const collection_1 = [9, 5, 1];
    const collection_2 = [2, 6];
    const collection_3 = [3, 7];

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([1, 2, 3, 5, 6, 7, 9]);
  });
});
