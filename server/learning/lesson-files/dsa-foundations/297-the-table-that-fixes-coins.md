title: The table that fixes coins
slug: the-table-that-fixes-coins
kind: reading
position: 15
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

The fix is the technique the next chapter teaches, and the shape of the failure shows why it is needed. The best answer for 6 depends on the best answer for 6 minus 4, 6 minus 3 and 6 minus 1, so you build a table of answers from 0 upwards and read the last cell.

```python
def min_coins(coins, amount):
    INF = float("inf")
    best = [0] + [INF] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and best[a - c] + 1 < best[a]:
                best[a] = best[a - c] + 1
    return best[amount] if best[amount] != INF else None

print(min_coins([1, 3, 4], 6))
print(min_coins([1, 5, 10, 25], 63))
print(min_coins([1, 5, 6], 10))
print(min_coins([3, 5], 7))
```

```text
2
6
2
None
```

Two for the 1, 3 and 4 system, six for the pocket coins, two for 1, 5 and 6, and None for 3 and 5 at 7, because 7 cannot be made at all.

The table says None by design. The greedy version says None by accident, and the difference matters the moment a caller asks for the number of coins rather than the coins.

> A sentinel that can be added to is a sentinel that lies. This table adds one to every entry, so infinity has to be a real infinity and not a minus one.

Your turn. Fill the table for coins 1, 3 and 4 up to amount 11 by hand, then check it with the function above. Say which cell the answer for 11 comes from.
