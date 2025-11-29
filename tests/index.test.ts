import { sortAscending, merge } from "../src/index";

describe("merge()", () => {
  // test("Should merge all three arrays and remove duplicate values.", () => {
  //   const a = [1, 2, 3];
  //   const b = [3, 4];
  //   const c = [4, 5];

  //   const result = merge(a, b, c);

  //   expect(result.sort()).toEqual([1, 2, 3, 4, 5]);
  // });
  test("should merge 3 arrays and return ascending array", () => {
    const c1 = [9, 7, 5, 3];
    const c2 = [1, 4, 6];
    const c3 = [0, 2, 8, 10];

    const result = merge(c1, c2, c3);

    expect(result).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  test("Should merge all three arrays without removing duplicate values", () => {
    const a = [1, 2, 3];
    const b = [2, 3];
    const c = [3, 4];

    const result = merge(a, b, c);

    expect(result).toEqual([1, 2, 2, 3, 3, 3, 4]);
  });

  test("Should correctly merge empty arrays.", () => {
    const result = merge([], [1, 2], []);
    expect(result).toEqual([1, 2]);
  });
});

describe("sortAscending()", () => {
  test("Should sort numbers in ascending order.", () => {
    const arr = [5, 2, 7, 1];
    const result = sortAscending(arr);
    expect(result).toEqual([1, 2, 5, 7]);
  });

  test("Should return an empty array when the input is empty.", () => {
    expect(sortAscending([])).toEqual([]);
  });

  test("Should work correctly when there are duplicate values.", () => {
    const arr = [4, 2, 2, 1];
    const result = sortAscending(arr);
    expect(result).toEqual([1, 2, 2, 4]);
  });
});
