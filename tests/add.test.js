import add from "../src/add.js";

describe("TC_add_01: positive and boundary cases", () => {
    test("adds 6 and 4 to get 10", () => {
        expect(add(6, 4)).toBe(10);
    });

    test("adds two cart prices with cents", () => {
        expect(add(1.25, 2.5)).toBe(3.75);
    });

    test("adds 0.10 and 0.20 to 0.30 to the cent", () => {
        expect(add(0.1, 0.2)).toBeCloseTo(0.3, 2);
    });

    test.each([
        [0, 0, 0],
        [3.75, 0, 3.75],
        [5, -2, 3],
        [-1.5, -1.5, -3],
    ])("adds %p and %p to get %p", (augend, addend, total) => {
        expect(add(augend, addend)).toBe(total);
    });
});

describe("TC_add_02: negative cases", () => {
    test("adds two prices given as text as numbers", () => {
        expect(add("1.25", "2.5")).toBe(3.75);
    });

    test("adds a text price and a number price as numbers", () => {
        expect(add("1", 2)).toBe(3);
    });
});