import add from "../src/add.js";
import reduce from "../src/reduce.js";
import toNumber from "../src/toNumber.js";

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

describe("AI_add_01: characterize missing values", () => {
    test("returns 0 when both values are missing", () => {
        expect(add()).toBe(0);
    });

    test.each([
        [5, undefined, 5],
        [undefined, 2, 2],
    ])("returns the given value when one is missing (%p, %p)", (augend, addend, total) => {
        expect(add(augend, addend)).toBe(total);
    });

    test("returns NaN when one value is NaN", () => {
        expect(add(NaN, 1)).toBeNaN();
    });
});

describe("AI_add_02: shopping cart total", () => {
    const cart = [
        { name: "Milk", price: "1.20" },
        { name: "Bread", price: "2.50" },
        { name: "Cheese", price: "6.90" },
    ];

    test("totals a cart of text prices after converting each price", () => {
        const total = reduce(cart, (sum, line) => add(sum, toNumber(line.price)), 0);

        expect(total).toBeCloseTo(10.6, 2);
    });

    test("totals a cart of text prices without converting them first", () => {
        const total = reduce(cart, (sum, line) => add(sum, line.price), 0);

        expect(total).toBeCloseTo(10.6, 2);
    });
});