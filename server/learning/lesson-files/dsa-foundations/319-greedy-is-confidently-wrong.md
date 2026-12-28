title: Greedy is confidently wrong
slug: greedy-is-confidently-wrong
kind: reading
position: 12
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

Coins 1, 3 and 4, and the fewest coins that make an amount. The greedy answer takes the biggest coin that fits, every time, and it looks obviously right until you try it.

```python
coins, amount, used = [1, 3, 4], 6, 0
for c in sorted(coins, reverse=True):
    used += amount // c
    amount %= c
print(used, amount)  # 3 0
```

Three coins and a remainder of zero. Four plus one plus one. The best answer is two coins, three and three. Greedy is not merely close here, it is confidently wrong, and it reports success because the remainder is zero and nothing checks the total.

That is the shape of every greedy failure: the local choice is defensible, the remainder comes out clean, and only a comparison against another answer shows the loss. A table compares.

Your turn. Take the coins 1, 5 and 6 and an amount of 10. Work out greedy's answer and the true answer by hand before you run anything. Then write the greedy loop and check. Finding the smallest case where greedy loses is the exercise, and it is smaller than most people guess.
