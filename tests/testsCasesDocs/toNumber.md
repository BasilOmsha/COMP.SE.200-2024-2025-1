# Test cases for toNumber.js

## TC_toNumber_01

| | |
| --- | --- |
| **Project name:** E-commerce store utility library | |
| **Test case ID:** TC_toNumber_01 | **Test designed by:** Basil Omsha |
| **Test priority (Low/Medium/High):** Medium | **Test designed date:** 1.12.2026 |
| **Library file:** toNumber.js | **Test executed by:** Basil Omsha |
| **Test title:** Convert prices to numbers | **Test execution date:** 6.12.2026 |
| **Scenario:** 2 (shopping cart) and 3 (product catalogue update) | **Type (positive/negative):** Positive |
| **Description:** Verify that toNumber.js converts numbers and number texts to the right number, including the extreme values in the doc and prices with spaces or a minus sign. | |
| **Pre-conditions:** The test environment is set up and toNumber.js is imported into the test file. | |
| **Dependencies:** isObject.js, isSymbol.js | |

| Step | Test steps | Test data | Expected result | Actual result | Status (Pass/Fail) | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Call toNumber with 3.2, compare | toNumber(3.2) | 3.2 | 3.2 | Pass |  |
| 2 | Call toNumber with Number.MIN_VALUE, compare | toNumber(Number.MIN_VALUE) | 5e-324 | 5e-324 | Pass |  |
| 3 | Call toNumber with Infinity, compare | toNumber(Infinity) | Infinity | Infinity | Pass |  |
| 4 | Call toNumber with the text '3.2', compare | toNumber('3.2') | 3.2 | 3.2 | Pass |  |
| 5 | Call toNumber with a text price with spaces, compare | toNumber(' 2.50 ') | 2.5 | 2.5 | Pass | |
| 6 | Call toNumber with a negative text price, compare | toNumber('-3.5') | -3.5 | -3.5 | Pass | |
| 7 | Call toNumber with a text price, compare | toNumber('1.25') | 1.25 | 1.25 | Pass | |

**Post-conditions:** none.

## TC_toNumber_02

| | |
| --- | --- |
| **Project name:** E-commerce store utility library | |
| **Test case ID:** TC_toNumber_02 | **Test designed by:** Basil Omsha |
| **Test priority (Low/Medium/High):** Medium | **Test designed date:** 1.12.2026 |
| **Library file:** toNumber.js | **Test executed by:** Basil Omsha |
| **Test title:** Reject malformed prices | **Test execution date:** 6.12.2026 |
| **Scenario:** 2 (shopping cart) and 3 (product catalogue update) | **Type (positive/negative):** Negative |
| **Description:** Verify that text that is not a valid number gives NaN, so the store can reject it instead of using a wrong price. | |
| **Pre-conditions:** The test environment is set up and toNumber.js is imported into the test file. | |
| **Dependencies:** isObject.js, isSymbol.js | |

| Step | Test steps | Test data | Expected result | Actual result | Status (Pass/Fail) | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Call toNumber with text that is not a number, check for NaN | toNumber('abc') | NaN | NaN | Pass | |
| 2 | Call toNumber with a number followed by letters, check for NaN | toNumber('12abc') | NaN | NaN | Pass | |
| 3 | Call toNumber with a price using a decimal comma, check for NaN | toNumber('1,25') | NaN | NaN | Pass | The store must accept only a decimal point |

**Post-conditions:** none.

Tests: tests/toNumber.test.js, suites "TC_toNumber_01" and "TC_toNumber_02".