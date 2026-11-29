import reduce from "../src/reduce.js";

describe("TC_reduce_01: positive and boundary cases", () => {
  // Test case from reduce.js doc
  test("reduces collection (Array) to an accumulated sum of elements. Returns sum.", () => {
    const result = reduce([1, 2], (sum, n) => sum + n, 0);
    expect(result).toBe(3);
  });

  // Test case from reduce.js doc
  test("reduces collection (Object) to an object where keys are grouped to arrays by value. Returns object.", () => {
    const result = reduce(
      { a: 1, b: 2, c: 1 },
      (result, value, key) => {
        (result[value] || (result[value] = [])).push(key);
        return result;
      },
      {},
    );

    // Iteration order is not guaranteed -> sort results for consistency
    const sortedResult = Object.fromEntries(
      Object.entries(result).map(([value, keys]) => [value, [...keys].sort()]),
    );
    expect(sortedResult).toEqual({ 1: ["a", "c"], 2: ["b"] });
  });

  test("totals cart prices entered as text after the iteratee converts them", () => {
    const prices = ["1.25", "2.50"];
    const total = reduce(prices, (sum, price) => sum + Number(price), 0);

    expect(total).toBe(3.75);
  });

  test("totals decimal cart prices within floating-point precision", () => {
    const prices = [0.1, 0.2];
    const total = reduce(prices, (sum, price) => sum + price, 0);

    expect(total).toBeCloseTo(0.30, 10);
  });

  test("uses the first array value as the seed and passes the running total", () => {
    const prices = [125, 250, 75];
    const iteratee = jest.fn((sum, price) => sum + price);

    expect(reduce(prices, iteratee)).toBe(450);
    expect(iteratee).toHaveBeenCalledTimes(2);
    expect(iteratee).toHaveBeenNthCalledWith(1, 125, 250, 1, prices);
    expect(iteratee).toHaveBeenNthCalledWith(2, 375, 75, 2, prices);
    expect(iteratee.mock.calls[0][3]).toBe(prices);
    expect(iteratee.mock.calls[1][3]).toBe(prices);
  });

  test("uses one object value as the seed and processes the other", () => {
    const prices = { bread: 125, milk: 250 };
    const iteratee = jest.fn((sum, price) => sum + price);

    expect(reduce(prices, iteratee)).toBe(375);
    expect(iteratee).toHaveBeenCalledTimes(1);

    const [seed, price, key, collection] = iteratee.mock.calls[0];
    expect([
      [125, 250, "milk"],
      [250, 125, "bread"],
    ]).toContainEqual([seed, price, key]);
    expect(collection).toBe(prices);
  });

  test.each([
    ["array", [125]],
    ["object", { bread: 125 }],
  ])(
    "returns the only value in a singleton %s without calling the iteratee",
    (_kind, collection) => {
      const iteratee = jest.fn();

      expect(reduce(collection, iteratee)).toBe(125);
      expect(iteratee).not.toHaveBeenCalled();
    },
  );
});

describe("AI_reduce_01: characterize empty collections", () => {
  // Characterization: the doc comment does not specify empty collections.
  test.each([
    ["array", []],
    ["object", {}],
  ])(
    "returns the seed for an empty %s or undefined when the seed is omitted",
    (_kind, collection) => {
      const iteratee = jest.fn();

      expect(reduce(collection, iteratee, 0)).toBe(0);
      expect(reduce(collection, iteratee)).toBeUndefined();
      expect(iteratee).not.toHaveBeenCalled();
    },
  );
});

describe("AI_reduce_02: characterize malformed inputs", () => {
  // Characterization: the doc comment does not specify malformed inputs.
  test.each([null, undefined, ""])(
    "returns the seed for invalid collection %p without calling the iteratee",
    (collection) => {
      const iteratee = jest.fn();

      expect(reduce(collection, iteratee, 0)).toBe(0);
      expect(iteratee).not.toHaveBeenCalled();
    },
  );

  test("throws TypeError when it tries to call a null iteratee", () => {
    expect(() => reduce([125], null, 0)).toThrow(TypeError);
  });
});
