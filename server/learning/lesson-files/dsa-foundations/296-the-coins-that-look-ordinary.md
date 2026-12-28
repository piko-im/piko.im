title: The coins that look ordinary
slug: the-coins-that-look-ordinary
kind: reading
position: 14
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

A claim about coins is worth a run, because the intuition is so strong. On 1, 5, 10 and 25 the same function is optimal. On 1, 5 and 6 it is not, and the two systems look equally ordinary.

```python
def greedy_coins(coins, amount):
    coins = sorted(coins, reverse=True)
    used = []
    for c in coins:
        while amount >= c:
            amount -= c
            used.append(c)
    return used if amount == 0 else None

print(len(greedy_coins([1, 5, 10, 25], 63)))
print(len(greedy_coins([1, 5, 6], 10)))
print(len(greedy_coins([1, 5, 6], 12)))
```

```text
6
5
2
```

Six coins for 63, which is the best possible. Then five coins at 10, where the best is two. Then two coins at 12, where two is right.

That last pair is the worst kind of wrong. The same rule fails at one amount and works at the next, on the same coins, so the test you happened to write passes and the amount you never tried does not.

Your turn. Take the 1, 5 and 6 system and find every amount from 1 to 20 where greedy is wrong. Write the list before you run anything, then find an amount where greedy is wrong by more than one coin.
