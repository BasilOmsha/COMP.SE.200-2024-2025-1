import get from "../src/get.js";
import toNumber from "../src/toNumber.js";
import add from "../src/add.js";

describe("TC_get_01: positive and boundary cases", () => {
    const object = { a: [{ b: { c: 3 } }] };
    const product = {
        name: "Milk",
        price: 5.99,
        producer: { name: "Maito Oy" },
        category: null,
        stock: 0,
        description: "",
        organic: false,
    };

    test("reads a nested value with a text path", () => {
        expect(get(object, "a[0].b.c")).toBe(3);
    });

    test("reads a nested value with a list path", () => {
        expect(get(object, ["a", "0", "b", "c"])).toBe(3);
    });

    test("returns the default value when the path does not exist", () => {
        expect(get(object, "a.b.c", "default")).toBe("default");
    });

    test("reads the producer name of a product", () => {
        expect(get(product, "producer.name")).toBe("Maito Oy");
    });

    test.each([
        ["category", null],
        ["stock", 0],
        ["description", ""],
        ["organic", false],
    ])("returns the stored %s value instead of the default", (field, expected) => {
        expect(get(product, field, "default")).toBe(expected);
    });

    test("returns the default for an optional field that is missing", () => {
        expect(get(product, "contents", "not specified")).toBe("not specified");
    });

    test.each([null, undefined])("returns the default when the product is %p", (missingProduct) => {
        expect(get(missingProduct, "name", "unknown")).toBe("unknown");
    });
});

describe("AI_get_01: characterize paths the doc does not cover", () => {
    test("reads a key that itself contains a dot", () => {
        expect(get({ "price.eur": 2.5 }, "price.eur")).toBe(2.5);
    });

    test("returns undefined for a missing field when no default is given", () => {
        expect(get({ name: "Milk" }, "category")).toBeUndefined();
    });

    test("returns the default for an empty path", () => {
        expect(get({ name: "Milk" }, [], "none")).toBe("none");
    });
});

describe("AI_get_02: new product from the producer view", () => {
    const submitted = {
        name: "Rye bread",
        price: "3.40",
        producer: { name: "Leipomo Oy" },
        images: ["rye.jpg"],
    };

    test("reads the mandatory fields of a submitted product", () => {
        expect(get(submitted, "name")).toBe("Rye bread");
        expect(get(submitted, "producer.name")).toBe("Leipomo Oy");
        expect(get(submitted, "images[0]")).toBe("rye.jpg");
    });

    test("shows a placeholder for the optional fields left blank", () => {
        expect(get(submitted, "category", "Uncategorized")).toBe("Uncategorized");
        expect(get(submitted, "contents", "Not specified")).toBe("Not specified");
    });

    test("adds the submitted text price to a cart total after converting it", () => {
        expect(add(4.5, toNumber(get(submitted, "price")))).toBeCloseTo(7.9, 2);
    });
});