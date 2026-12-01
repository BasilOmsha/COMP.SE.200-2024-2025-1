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

describe("AI_upperFirst_01: multilingual catalogue descriptions", () => {
  test.each([
    ["e\u0301clair au Chocolat", "E\u0301clair au Chocolat"],
    ["ßauer", "SSauer"],
    ["👩‍🌾 farm eggs", "👩‍🌾 farm eggs"],
  ])("formats %p without changing the trailing text", (description, expected) => {
    expect(upperFirst(description)).toBe(expected);
  });
});

describe("AI_upperFirst_02: characterize non-string descriptions", () => {
  test("returns a blank description for null", () => {
    expect(upperFirst(null)).toBe("");
  });

  test("throws TypeError for a nonzero numeric description", () => {
    expect(() => upperFirst(42)).toThrow(TypeError);
  });
});
