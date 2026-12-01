import chunk from "../src/chunk.js";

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