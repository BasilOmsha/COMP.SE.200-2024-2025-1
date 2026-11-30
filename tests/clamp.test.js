import clamp from "../src/clamp.js";
import toNumber from "../src/toNumber.js";

describe("TC_clamp_01: positive and boundary cases", () => {
  // Test case from clamp.js doc
  test("returns the lower bound when the input is too low", () => {
    const result = clamp(-10, -5, 5);
    expect(result).toBe(-5);
  });

  // Test case from clamp.js doc
  test("returns the upper bound when the input is too high", () => {
    const result = clamp(10, -5, 5);
    expect(result).toBe(5);
  });

  test.each([-4, 0, 4])(
    "preserves %i inside the range from -5 to 5",
    (input) => {
      expect(clamp(input, -5, 5)).toBe(input);
    },
  );

  test.each([-5, 5])("preserves %i at the exact bound", (input) => {
    expect(clamp(input, -5, 5)).toBe(input);
  });

  test("clamps a negative input to a lower bound of zero", () => {
    expect(clamp(-1, 0, 5)).toBe(0);
  });

  test("clamps a positive input to an upper bound of zero", () => {
    expect(clamp(1, -5, 0)).toBe(0);
  });

  test("returns zero when both bounds are zero", () => {
    expect(clamp(1, 0, 0)).toBe(0);
  });
});

describe("AI_clamp_01: cart quantity updates", () => {
  test("limits a quantity entered as text to the remaining stock", () => {
    const quantity = clamp(toNumber(" 8 "), 1, 6);

    expect(quantity).toBe(6);
  });

  test("preserves NaN for an unparseable quantity", () => {
    expect(clamp(toNumber("two"), 1, 6)).toBeNaN();
  });
});
