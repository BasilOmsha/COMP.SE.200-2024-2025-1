import upperFirst from "../src/upperFirst.js";

describe("TC_upperFirst_01: positive and boundary cases", () => {
  // Test case from upperFirst.js doc
  test("converts fred to Fred", () => {
    expect(upperFirst("fred")).toBe("Fred");
  });

  // Test case from upperFirst.js doc
  test("preserves FRED", () => {
    expect(upperFirst("FRED")).toBe("FRED");
  });

  test("uppercases the first character without changing the rest", () => {
    expect(upperFirst("fresh MILK")).toBe("Fresh MILK");
  });

  test("uppercases a single lowercase character", () => {
    expect(upperFirst("a")).toBe("A");
  });

  test("returns an empty string for empty input", () => {
    expect(upperFirst("")).toBe("");
  });

  test("defaults to an empty string when the argument is omitted", () => {
    expect(upperFirst()).toBe("");
  });

  test.each([" fresh milk", "2 apples"])(
    "preserves %p when the first character has no uppercase form",
    (input) => {
      expect(upperFirst(input)).toBe(input);
    },
  );

  test("uppercases a non-ASCII first letter", () => {
    expect(upperFirst("äyriäiset")).toBe("Äyriäiset");
  });
});
