import ceil from "../src/ceil.js";
import add from "../src/add.js";
import toNumber from "../src/toNumber.js";

describe("TC_ceil_01: positive and boundary cases", () => {
  // Test cases from ceil.js doc.
  test("rounds 4.006 up to 5 when precision is omitted", () => {
    expect(ceil(4.006)).toBe(5);
  });

  test("rounds 6.004 up to 6.01 at precision 2", () => {
    expect(ceil(6.004, 2)).toBe(6.01);
  });

  test("rounds 6040 up to 6100 at precision -2", () => {
    expect(ceil(6040, -2)).toBe(6100);
  });

  test.each([
    [1.229, 1.23],
    [1.23, 1.23],
    [1.231, 1.24],
  ])("rounds %p to %p at the cent boundary", (price, expected) => {
    expect(ceil(price, 2)).toBe(expected);
  });

  test("preserves a price with fewer than two decimal places", () => {
    expect(ceil(1.2, 2)).toBe(1.2);
  });

  test("rounds a cart sum just below its exact cent value up to that value", () => {
    const total = 0.7 + 0.1;

    expect(ceil(total, 2)).toBe(0.8);
  });

  test("rounds a negative number toward positive infinity", () => {
    expect(ceil(-6.019, 2)).toBe(-6.01);
  });

  test("preserves zero at precision 2", () => {
    expect(ceil(0, 2)).toBe(0);
  });

  test("preserves an exact multiple of 100 at precision -2", () => {
    expect(ceil(6100, -2)).toBe(6100);
  });
});

describe("AI_ceil_01: cart totals from text prices", () => {
  test("rounds the combined price once, after adding both cart lines", () => {
    const subtotal = add(toNumber("0.145"), toNumber("0.202"));

    // 0.347 rounds up to 0.35; rounding each line first would charge 0.36.
    expect(ceil(subtotal, 2)).toBe(0.35);
  });

  test("keeps an unparseable price from becoming a numeric total", () => {
    expect(ceil(toNumber("price pending"), 2)).toBeNaN();
  });
});

describe("AI_ceil_02: search result page counts", () => {
  test.each([
    [0, 0],
    [4, 1],
    [5, 2],
  ])("allocates pages for %i matches at four per page", (matches, pages) => {
    expect(ceil(matches / 4)).toBe(pages);
  });
});
