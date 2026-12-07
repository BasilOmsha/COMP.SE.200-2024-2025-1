import filter from "../src/filter.js";
import toNumber from "../src/toNumber.js";

describe("TC_filter_01: positive and boundary cases", () => {
    test("returns only the active users", () => {
        const users = [
            { user: "barney", active: true },
            { user: "fred", active: false },
        ];

        expect(filter(users, ({ active }) => active)).toEqual([{ user: "barney", active: true }]);
    });

    test("returns the products under 10 euros in their original order", () => {
        const products = [
            { name: "Bread", price: 2.5 },
            { name: "Cheese", price: 6.9 },
            { name: "Milk", price: 1.2 },
            { name: "Coffee", price: 13.7 },
        ];

        expect(filter(products, (product) => product.price < 10)).toEqual([
            { name: "Bread", price: 2.5 },
            { name: "Cheese", price: 6.9 },
            { name: "Milk", price: 1.2 },
        ]);
    });

    test("keeps matching products at the first and last position", () => {
        const products = ["Bread", "Cheese", "Honey", "Butter"];

        expect(filter(products, (name) => name.startsWith("B"))).toEqual(["Bread", "Butter"]);
    });

    test("calls the predicate with the value, index and whole list", () => {
        const products = ["Bread", "Milk"];
        const predicate = jest.fn(() => true);

        filter(products, predicate);

        expect(predicate).toHaveBeenCalledTimes(2);
        expect(predicate).toHaveBeenNthCalledWith(1, "Bread", 0, products);
        expect(predicate).toHaveBeenNthCalledWith(2, "Milk", 1, products);
    });

    test("returns a new list and does not change the original", () => {
        const products = ["Bread", "Cheese", "Milk"];

        const result = filter(products, () => true);

        expect(result).not.toBe(products);
        expect(products).toEqual(["Bread", "Cheese", "Milk"]);
    });

    test.each([
        ["an empty list when no product matches", ["Bread", "Honey"], []],
        ["an empty list for an empty search result", [], []],
        ["every product when all match", ["Milk", "Butter"], ["Milk", "Butter"]],
        ["the only product when a one-item list matches", ["Milk"], ["Milk"]],
    ])("returns %s", (_case, products, expected) => {
        const dairy = ["Milk", "Butter", "Cheese"];

        expect(filter(products, (name) => dairy.includes(name))).toEqual(expected);
    });
});

describe("AI_filter_01: characterize inputs the doc does not cover", () => {
    test.each([null, undefined])("returns an empty list when the search results are %p", (results) => {
        expect(filter(results, () => true)).toStrictEqual([]);
    });

    test("keeps products when the predicate returns a truthy non-boolean value", () => {
        const products = [{ name: "Milk", stock: 3 }, { name: "Bread", stock: 0 }];

        expect(filter(products, (product) => product.stock)).toStrictEqual([{ name: "Milk", stock: 3 }]);
    });
});

describe("AI_filter_02: price filter on imported text prices", () => {
    test("filters products up to 3 euros when prices are stored as text", () => {
        const imported = [
            { name: "Milk", price: "1.20" },
            { name: "Cheese", price: "6.90" },
            { name: "Bread", price: " 2.50 " },
        ];

        expect(filter(imported, (product) => toNumber(product.price) <= 3)).toStrictEqual([
            { name: "Milk", price: "1.20" },
            { name: "Bread", price: " 2.50 " },
        ]);
    });

    test("leaves out a product whose price cannot be read", () => {
        const imported = [{ name: "Milk", price: "1,20" }, { name: "Bread", price: "2.50" }];

        expect(filter(imported, (product) => toNumber(product.price) <= 3)).toStrictEqual([
            { name: "Bread", price: "2.50" },
        ]);
    });
});