import toNumber from "../src/toNumber.js";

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