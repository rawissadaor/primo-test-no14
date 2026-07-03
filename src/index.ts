import { merge } from './merge';


// collection_1: descending (max to min)
const collection_1 = [9, 7, 5, 3, 1];

// collection_2 and collection_3: ascending (min to max)
const collection_2 = [2, 4, 6, 8];
const collection_3 = [0, 10, 11];

const result = merge(collection_1, collection_2, collection_3);

console.log('collection_1:', collection_1);
console.log('collection_2:', collection_2);
console.log('collection_3:', collection_3);
console.log('Merged:', result);
