# Test cases for filter.js

## TC_filter_01

| | |
| --- | --- |
| **Project name:** E-commerce store utility library | |
| **Test case ID:** TC_filter_01 | **Test designed by:** Basil Omsha |
| **Test priority (Low/Medium/High):** High | **Test designed date:** 1.12.2026 |
| **Library file:** filter.js | **Test executed by:** Basil Omsha |
| **Test title:** Filter search results | **Test execution date:** 6.12.2026 |
| **Scenario:** 1 (product search) | **Type (positive/negative):** Positive |
| **Description:** Verify that filter.js returns a new list with only the elements the predicate accepts, in their original order, also when nothing or everything matches. | |
| **Pre-conditions:** The test environment is set up and filter.js is imported into the test file. | |
| **Dependencies:** none | |

| Step | Test steps | Test data | Expected result | Actual result | Status (Pass/Fail) | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Create the user list, call filter with the active predicate, compare the result | [{ user: 'barney', active: true }, { user: 'fred', active: false }], ({ active }) => active | [{ user: 'barney', active: true }] | [{ user: 'barney', active: true }] | Pass |  |
| 2 | Create four products with prices, call filter with price < 10, compare the result and its order | Bread 2.5, Cheese 6.9, Milk 1.2, Coffee 13.7 | Bread, Cheese, Milk in this order | Bread, Cheese, Milk | Pass | |
| 3 | Create a list where only the first and last names start with B, call filter with that check, compare | ['Bread', 'Cheese', 'Honey', 'Butter'], name starts with 'B' | ['Bread', 'Butter'] | ['Bread', 'Butter'] | Pass | |
| 4 | Create a two-item list and a jest.fn predicate returning true, call filter, check the call count and each call's arguments | ['Bread', 'Milk'], jest.fn(() => true) | 2 calls, ('Bread', 0, list) and ('Milk', 1, list) | 2 calls with those arguments | Pass | |
| 5 | Create a list, call filter with a predicate that keeps everything, check the result is a different list and the original is unchanged | ['Bread', 'Cheese', 'Milk'], () => true | New list, original still ['Bread', 'Cheese', 'Milk'] | New list, original unchanged | Pass | |
| 6 | Create a list with no dairy products, call filter with the dairy check, compare | ['Bread', 'Honey'] | [] | [[]] | Fail | BUG-03 |
| 7 | Call filter on an empty list with the dairy check, compare | [] | [] | [[]] | Fail | BUG-03 |
| 8 | Create a list of only dairy products, call filter with the dairy check, compare | ['Milk', 'Butter'] | ['Milk', 'Butter'] | ['Milk', 'Butter'] | Pass | |
| 9 | Create a one-item dairy list, call filter with the dairy check, compare | ['Milk'] | ['Milk'] | ['Milk'] | Pass | |

**Post-conditions:** The original list is unchanged (step 5).

Tests: tests/filter.test.js, suite "TC_filter_01". The dairy check is (name) => ['Milk', 'Butter', 'Cheese'].includes(name).