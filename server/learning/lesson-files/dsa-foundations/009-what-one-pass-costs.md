title: What one pass costs
slug: what-one-pass-costs
kind: reading
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: what-an-algorithm-is
unit_title: WHAT AN ALGORITHM IS
unit_position: 0
unit_level: beginner

I ask this question before I ask whether the code works: what does it cost? The largest-number loop makes one comparison per number after the first, so n numbers cost n - 1 comparisons and at most one assignment per pass.

| numbers | comparisons |
|---|---|
| 1 | 0 |
| 2 | 1 |
| 10 | 9 |
| 100 | 99 |

> Writing for x in nums[1:] looks tidier than walking an index, and it quietly copies the list on every call, so that version costs O(n) extra space. Same answer, worse bill.

Double the list and the work doubles, because one loop runs once per element. Put a second loop inside the first and twice the elements would be four times the work, since every trip of the outer loop drags a whole inner loop with it. That is the difference between linear and quadratic work, and the names are O(n) and O(n squared).

Extra memory is the other half. This version keeps one variable for the best, one index, and the loop's own bookkeeping. It never copies the list, so the extra space does not grow with n, which is O(1).

Count the operations instead of timing them. A stopwatch tells you how fast this machine is today. A count tells you what happens at a million.
