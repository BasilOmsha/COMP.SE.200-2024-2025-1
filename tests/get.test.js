import get from "../src/get.js";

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