export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const result: number[] = [];

  // Pointers for each collection
  let p1 = collection_1.length - 1; 
  let p2 = 0;
  let p3 = 0;

  while (p1 >= 0 || p2 < collection_2.length || p3 < collection_3.length) {
    const candidates: { value: number; source: 1 | 2 | 3 }[] = [];

    if (p1 >= 0) {
      candidates.push({ value: collection_1[p1], source: 1 });
    }
    if (p2 < collection_2.length) {
      candidates.push({ value: collection_2[p2], source: 2 });
    }
    if (p3 < collection_3.length) {
      candidates.push({ value: collection_3[p3], source: 3 });
    }

    if (candidates.length === 0) {
      break;
    }

    // Find the smallest value manually (no .sort() allowed)
    let minIdx = 0;
    for (let i = 1; i < candidates.length; i++) {
      if (candidates[i].value < candidates[minIdx].value) {
        minIdx = i;
      }
    }

    const chosen = candidates[minIdx];
    result.push(chosen.value);

    // Advance the pointer of the collection we took the value from
    if (chosen.source === 1) {
      p1--;
    } else if (chosen.source === 2) {
      p2++;
    } else {
      p3++;
    }
  }

  return result;
}
