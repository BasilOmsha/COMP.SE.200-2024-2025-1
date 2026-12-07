# Test cases for get.js

## TC_get_01

| | |
| --- | --- |
| **Project name:** E-commerce store utility library | |
| **Test case ID:** TC_get_01 | **Test designed by:** Basil Omsha |
| **Test priority (Low/Medium/High):** High | **Test designed date:** 1.12.2026 |
| **Library file:** get.js | **Test executed by:** Basil Omsha |
| **Test title:** Read product fields by path | **Test execution date:** 6.12.2026 |
| **Scenario:** 3 (product catalogue update) | **Type (positive/negative):** Positive |
| **Description:** Verify that get.js reads values by a text or list path, returns stored values like null, 0, empty text and false as they are, and returns the default only when the value is undefined. | |
| **Pre-conditions:** The test environment is set up and get.js is imported into the test file. | |
| **Dependencies:** none | |

| Step | Test steps | Test data | Expected result | Actual result | Status (Pass/Fail) | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Call get on the doc object with a text path, compare | { a: [{ b: { c: 3 } }] }, 'a[0].b.c' | 3 | 3 | Pass |  |
| 2 | Call get on the doc object with a list path, compare | { a: [{ b: { c: 3 } }] }, ['a', '0', 'b', 'c'] | 3 | 3 | Pass |  |
| 3 | Call get on the doc object with a path that does not exist and a default, compare | { a: [{ b: { c: 3 } }] }, 'a.b.c', 'default' | 'default' | 'default' | Pass |  |
| 4 | Call get on the product with the producer name path, compare | product, 'producer.name' | 'Maito Oy' | 'Maito Oy' | Pass | |
| 5 | Call get on the product with the category field and a default, compare | product, 'category', 'default' | null | null | Pass | |
| 6 | Call get on the product with the stock field and a default, compare | product, 'stock', 'default' | 0 | 0 | Pass | |
| 7 | Call get on the product with the description field and a default, compare | product, 'description', 'default' | '' | '' | Pass | |
| 8 | Call get on the product with the organic field and a default, compare | product, 'organic', 'default' | false | false | Pass | |
| 9 | Call get on the product with a missing optional field and a default, compare | product, 'contents', 'not specified' | 'not specified' | 'not specified' | Pass | |
| 10 | Call get with null instead of a product and a default, compare | null, 'name', 'unknown' | 'unknown' | 'unknown' | Pass | |
| 11 | Call get with undefined instead of a product and a default, compare | undefined, 'name', 'unknown' | 'unknown' | 'unknown' | Pass | |

**Post-conditions:** none, get only reads the object.

Tests: tests/get.test.js, suite "TC_get_01". The product is { name: 'Milk', price: 5.99, producer: { name: 'Maito Oy' }, category: null, stock: 0, description: '', organic: false }.