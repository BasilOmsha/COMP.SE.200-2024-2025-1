import isEmpty from "../src/isEmpty.js";
import get from "../src/get.js";

describe("TC_isEmpty_01: positive and boundary cases", () => {
  // Test cases from isEmpty.js doc.
  test.each([
    [null, true],
    [true, true],
    [1, true],
    [[1, 2, 3], false],
    ["abc", false],
    [{ a: 1 }, false],
  ])("checks documented input %p (expected %j)", (input, expected) => {
    expect(isEmpty(input)).toBe(expected);
  });

  test.each([
    ["a missing field", undefined, true],
    ["a blank field", "", true],
    ["a one-character field", "a", false],
    ["a whitespace-only field", " ", false],
  ])("checks %s by its value", (_name, value, expected) => {
    expect(isEmpty(value)).toBe(expected);
  });

  test.each([
    ["array", [], new Array(1)],
    ["buffer", Buffer.alloc(0), Buffer.alloc(1)],
    ["typed array", new Uint8Array(0), new Uint8Array(1)],
    ["map", new Map(), new Map([["name", "Bread"]])],
    ["set", new Set(), new Set(["Bread"])],
  ])(
    "distinguishes an empty %s from one with length or size 1",
    (_kind, empty, nonEmpty) => {
      expect(isEmpty(empty)).toBe(true);
      expect(isEmpty(nonEmpty)).toBe(false);
    },
  );

  test("checks an arguments object by its length", () => {
    function getArguments() {
      return arguments;
    }

    expect(isEmpty(getArguments())).toBe(true);
    expect(isEmpty(getArguments("Bread"))).toBe(false);
  });

  test("checks a jQuery-like collection by its length", () => {
    const empty = { length: 0, splice: Array.prototype.splice };
    const nonEmpty = { ...empty, 0: "Bread", length: 1 };

    expect(isEmpty(empty)).toBe(true);
    expect(isEmpty(nonEmpty)).toBe(false);
  });

  test.each([
    ["no properties", {}, true],
    ["an inherited property", Object.create({ name: "Bread" }), true],
    [
      "a non-enumerable property",
      Object.defineProperty({}, "name", { value: "Bread", enumerable: false }),
      true,
    ],
    ["a symbol-keyed property", { [Symbol("name")]: "Bread" }, true],
    ["an own enumerable string key with a blank value", { name: "" }, false],
  ])("checks an object with %s", (_description, value, expected) => {
    expect(isEmpty(value)).toBe(expected);
  });
});

describe("AI_isEmpty_01: catalogue submission fields", () => {
  test.each([
    [{ name: "Rye", price: "2.50", producer: "Mill", description: "" }, []],
    [{ name: "", price: "2.50" }, ["name", "producer"]],
  ])("identifies the empty mandatory fields in %p", (product, expected) => {
    const requiredFields = ["name", "price", "producer"];
    const missing = requiredFields.filter((field) => isEmpty(get(product, field)));

    expect(missing).toEqual(expected);
  });
});

describe("AI_isEmpty_02: cart contents after removal", () => {
  test("an empty cart map stays empty even when it has a currency property", () => {
    const lines = new Map([["rye", 1]]);
    lines.currency = "EUR";

    expect(isEmpty(lines)).toBe(false);
    lines.delete("rye");
    expect(isEmpty(lines)).toBe(true);
  });
});
