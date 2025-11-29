function sortAscending(arr: number[]): number[] {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j]! > arr[j + 1]!) {
        [arr[j]!, arr[j + 1]!] = [arr[j + 1]!, arr[j]!];
      }
    }
  }
  return arr;
}

function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const merged: number[] = [
    // ...new Set([...collection_1, ...collection_2, ...collection_3]), // ลบค่าซ้ำ
    ...collection_1,
    ...collection_2,
    ...collection_3, // ไม่ลบค่าซ้ำ
  ];
  return sortAscending(merged);
}

const collection_1: number[] = [9, 7, 5, 3];
const collection_2: number[] = [1, 4, 6];
const collection_3: number[] = [0, 2, 8, 10];

// const collection_1: number[] = [3, 2, 1];
// const collection_2: number[] = [2, 3];
// const collection_3: number[] = [3, 4];

const result: number[] = merge(collection_1, collection_2, collection_3);
console.log(result);

export { merge, sortAscending };
