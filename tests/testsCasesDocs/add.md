# Test cases for add.js

## TC_add_01

| | |
| --- | --- |
| **Project name:** E-commerce store utility library | |
| **Test case ID:** TC_add_01 | **Test designed by:** Basil Omsha |
| **Test priority (Low/Medium/High):** High | **Test designed date:** 1.12.2026 |
| **Library file:** add.js | **Test executed by:** Basil Omsha |
| **Test title:** Add prices in the shopping cart | **Test execution date:** 6.12.2026 |
| **Scenario:** 2 (shopping cart) | **Type (positive/negative):** Positive |
| **Description:** Verify that add.js returns the sum of two numbers, including prices with cents, zero and negative amounts. | |
| **Pre-conditions:** The test environment is set up and add.js is imported into the test file. | |
| **Dependencies:** none | |

| Step | Test steps | Test data | Expected result | Actual result | Status (Pass/Fail) | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Call add with 6 and 4, compare | add(6, 4) | 10 | 10 | Pass |  |
| 2 | Call add with two prices with cents, compare | add(1.25, 2.5) | 3.75 | 3.75 | Pass | |
| 3 | Call add with 0.1 and 0.2, compare to two decimals | add(0.1, 0.2) | 0.3 to two decimals | 0.30000000000000004 | Pass | Totals must be rounded to cents |
| 4 | Call add with 0 and 0, compare | add(0, 0) | 0 | 0 | Pass | |
| 5 | Call add with a total and 0, compare | add(3.75, 0) | 3.75 | 3.75 | Pass | |
| 6 | Call add with a total and a negative discount, compare | add(5, -2) | 3 | 3 | Pass | |
| 7 | Call add with two negative amounts, compare | add(-1.5, -1.5) | -3 | -3 | Pass | |

**Post-conditions:** none.

## TC_add_02

| | |
| --- | --- |
| **Project name:** E-commerce store utility library | |
| **Test case ID:** TC_add_02 | **Test designed by:** Basil Omsha |
| **Test priority (Low/Medium/High):** High | **Test designed date:** 1.12.2026 |
| **Library file:** add.js | **Test executed by:** Basil Omsha |
| **Test title:** Add prices given as text | **Test execution date:** 6.12.2026 |
| **Scenario:** 2 (shopping cart) | **Type (positive/negative):** Negative |
| **Description:** Verify that prices given as text, for example from the mass import or a form, are still added as numbers. The doc says add takes numbers, so the expected result is an assumption of the test plan. | |
| **Pre-conditions:** The test environment is set up and add.js is imported into the test file. | |
| **Dependencies:** none | |

| Step | Test steps | Test data | Expected result | Actual result | Status (Pass/Fail) | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Call add with two prices as text, compare | add('1.25', '2.5') | 3.75 | '1.252.5' | Fail | BUG-04 |
| 2 | Call add with one text price and one number, compare | add('1', 2) | 3 | '12' | Fail | BUG-04 |

**Post-conditions:** none.

Tests: tests/add.test.js, suites "TC_add_01" and "TC_add_02".