import chunk from "../src/chunk.js";
import filter from "../src/filter.js";

// toStrictEqual because toEqual ignores undefined items in arrays
describe("TC_chunk_01: positive cases (pre-planned phase 1 doc)", () => {
    test("splits five search results into pages of two, last page not full", () => {
        const results = ["Bread", "Cheese", "Honey", "Milk", "Butter"];

        expect(chunk(results, 2)).toStrictEqual([["Bread", "Cheese"], ["Honey", "Milk"], ["Butter"]]);
    });

    test("splits four search results into pages of two", () => {
        const results = ["Bread", "Cheese", "Honey", "Milk"];

        expect(chunk(results, 2)).toStrictEqual([["Bread", "Cheese"], ["Honey", "Milk"]]);
    });

    test("splits an empty search result", () => {
        const results = [];

        expect(chunk(results, 2)).toStrictEqual([]);
    });

    test("does not change the original list", () => {
        const results = ["Bread", "Cheese", "Honey", "Milk", "Butter"];

        chunk(results, 2);

        expect(results).toEqual(["Bread", "Cheese", "Honey", "Milk", "Butter"]);
    });
});

describe("TC_chunk_02: boundary and negative cases (pre-planned phase 1 doc)", () => {
    test("returns one page when the page size is bigger than the list", () => {
        const results = ["Bread", "Cheese", "Honey", "Milk"];

        expect(chunk(results, 5)).toStrictEqual([["Bread", "Cheese", "Honey", "Milk"]]);
    });

    test("returns one product per page with the smallest allowed page size", () => {
        const results = ["Bread", "Cheese", "Honey", "Milk"];

        expect(chunk(results, 1)).toStrictEqual([["Bread"], ["Cheese"], ["Honey"], ["Milk"]]);
    });

    test("returns an empty list when the list is missing", () => {
        expect(chunk(null, 2)).toStrictEqual([]);
    });

    test("does not change the original list", () => {
        const results = ["Bread", "Cheese", "Honey", "Milk"];

        chunk(results, 1);

        expect(results).toEqual(["Bread", "Cheese", "Honey", "Milk"]);
    });
});

describe("AI_chunk_01: characterize page sizes the doc does not cover", () => {
    test.each([0, -2])("returns no pages for page size %p", (size) => {
        expect(chunk(["Bread", "Milk"], size)).toStrictEqual([]);
    });

    test("uses page size 1 when the size is omitted", () => {
        expect(chunk(["Bread", "Milk"])).toStrictEqual([["Bread"], ["Milk"]]);
    });

    test("rounds a decimal page size down to a whole number", () => {
        expect(chunk(["Bread", "Milk", "Honey"], 2.7)).toStrictEqual([["Bread", "Milk"], ["Honey"]]);
    });

    test("accepts a page size given as text", () => {
        expect(chunk(["Bread", "Milk", "Honey"], "2")).toStrictEqual([["Bread", "Milk"], ["Honey"]]);
    });
});

describe("AI_chunk_02: search results split into pages", () => {
    test("pages only the dairy products from a search, two per page", () => {
        const searchResults = [
            { name: "Milk", category: "dairy" },
            { name: "Bread", category: "bakery" },
            { name: "Butter", category: "dairy" },
            { name: "Cheese", category: "dairy" },
        ];

        const dairy = filter(searchResults, (product) => product.category === "dairy");

        expect(chunk(dairy, 2)).toStrictEqual([
            [{ name: "Milk", category: "dairy" }, { name: "Butter", category: "dairy" }],
            [{ name: "Cheese", category: "dairy" }],
        ]);
    });

    test("shows no pages when the filtered search has no matches", () => {
        const searchResults = [{ name: "Bread", category: "bakery" }];

        const dairy = filter(searchResults, (product) => product.category === "dairy");

        expect(chunk(dairy, 2)).toStrictEqual([]);
    });
});