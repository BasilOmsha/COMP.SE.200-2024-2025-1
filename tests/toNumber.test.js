import toNumber from "../src/toNumber.js";
import add from "../src/add.js";

describe("TC_toNumber_01: positive and boundary cases", () => {
    test.each([
        [3.2, 3.2],
        [Number.MIN_VALUE, 5e-324], // smallest positive number
        [Infinity, Infinity],
        ["3.2", 3.2],
    ])("converts %p to %p", (value, expected) => {
        expect(toNumber(value)).toBe(expected);
    });

    test.each([
        [" 2.50 ", 2.5],
        ["-3.5", -3.5],
        ["1.25", 1.25],
    ])("converts the text price %p to %p", (value, expected) => {
        expect(toNumber(value)).toBe(expected);
    });
});

describe("TC_toNumber_02: negative cases", () => {
    test.each(["abc", "12abc", "1,25"])("returns NaN for the malformed price %p", (value) => {
        expect(toNumber(value)).toBeNaN();
    });
});

describe("AI_toNumber_01: characterize values the doc does not cover", () => {
    test.each([
        [null, 0],
        [true, 1],
        [false, 0],
        ["0b1010", 10],
        ["0o17", 15],
        ["0x1A", 26],
        [[5], 5],
    ])("converts %p to %p", (value, expected) => {
        expect(toNumber(value)).toBe(expected);
    });

    test.each([undefined, "-0x1A", {}, Symbol("price")])("returns NaN for %p", (value) => {
        expect(toNumber(value)).toBeNaN();
    });
});

describe("AI_toNumber_02: cart quantities from a form", () => {
    test("converts a typed quantity and a text price before adding them to the cart", () => {
        const quantity = toNumber(" 3 ");
        const linePrice = quantity * toNumber("1.20");

        expect(add(2.5, linePrice)).toBeCloseTo(6.1, 2);
    });

    test("rejects a blank required price instead of treating it as free", () => {
        expect(toNumber("")).toBeNaN();
    });
});