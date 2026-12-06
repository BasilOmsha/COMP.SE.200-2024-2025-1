# Test cases for chunk.js

## TC_chunk_01

| | |
| --- | --- |
| **Project name:** E-commerce store utility library | |
| **Test case ID:** TC_chunk_01 | **Test designed by:** Basil Omsha |
| **Test priority (Low/Medium/High):** Medium | **Test designed date:** 7.11.2026 |
| **Library file:** chunk.js | **Test executed by:** Basil Omsha |
| **Test title:** Split search results into pages | **Test execution date:** 6.12.2026 |
| **Scenario:** 1 (product search) | **Type (positive/negative):** Positive |
| **Description:** Verify that chunk.js splits a list of search results into pages of a given size, and that the last page holds the remaining products when the list cannot be split evenly. | |
| **Pre-conditions:** The test environment is set up and chunk.js is imported into the test file. | |
| **Dependencies:** slice.js, toInteger.js | |

| Step | Test steps | Test data | Expected result | Actual result | Status (Pass/Fail) | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Create a list of five products, call chunk with page size 2, compare the pages | chunk(['Bread', 'Cheese', 'Honey', 'Milk', 'Butter'], 2) | [['Bread', 'Cheese'], ['Honey', 'Milk'], ['Butter']] | [['Butter', undefined], undefined, undefined] | Fail | Last page not full. BUG-01 |
| 2 | Create a list of four products, call chunk with page size 2, compare the pages | chunk(['Bread', 'Cheese', 'Honey', 'Milk'], 2) | [['Bread', 'Cheese'], ['Honey', 'Milk']] | [['Honey', 'Milk'], undefined] | Fail | Pages split evenly. BUG-01 |
| 3 | Call chunk on an empty list with page size 2, compare the result | chunk([], 2) | [] | [] | Pass | Search with no matches |

**Post-conditions:** The original list of search results is unchanged. Pass.

## TC_chunk_02

| | |
| --- | --- |
| **Project name:** E-commerce store utility library | |
| **Test case ID:** TC_chunk_02 | **Test designed by:** Basil Omsha |
| **Test priority (Low/Medium/High):** Medium | **Test designed date:** 7.11.2026 |
| **Library file:** chunk.js | **Test executed by:** Basil Omsha |
| **Test title:** Split search results into pages | **Test execution date:** 6.12.2026 |
| **Scenario:** 1 (product search) | **Type (positive/negative):** Negative |
| **Description:** Verify that chunk.js handles page sizes at the edges of the allowed range and a missing list without crashing. | |
| **Pre-conditions:** The test environment is set up and chunk.js is imported into the test file. | |
| **Dependencies:** slice.js, toInteger.js | |

| Step | Test steps | Test data | Expected result | Actual result | Status (Pass/Fail) | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Create a list of four products, call chunk with page size 5, compare the pages | chunk(['Bread', 'Cheese', 'Honey', 'Milk'], 5) | [['Bread', 'Cheese', 'Honey', 'Milk']] | [['Bread', 'Cheese', 'Honey', 'Milk', undefined]] | Fail | One page that is not full. BUG-02 |
| 2 | Create a list of four products, call chunk with page size 1, compare the pages | chunk(['Bread', 'Cheese', 'Honey', 'Milk'], 1) | [['Bread'], ['Cheese'], ['Honey'], ['Milk']] | [['Milk'], undefined, undefined, undefined] | Fail | Lower edge of allowed size. BUG-01 |
| 3 | Call chunk with null instead of a list and page size 2, compare the result | chunk(null, 2) | [] | [] | Pass | Unexpected input, should not crash |

**Post-conditions:** The original list of search results is unchanged. Pass.

Tests: tests/chunk.test.js, suites "TC_chunk_01" and "TC_chunk_02".