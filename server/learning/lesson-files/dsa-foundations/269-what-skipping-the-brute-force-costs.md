title: What skipping the brute force costs
slug: what-skipping-the-brute-force-costs
kind: reading
position: 13
track: dsa-foundations
track_title: DSA Foundations
unit: working-through-a-problem-out-loud
unit_title: WORKING THROUGH A PROBLEM OUT LOUD
unit_position: 21
unit_level: beginner

Someone who can see the fast answer often skips the brute force, because saying the slow version feels like a wasted minute. Here is what that minute buys.

I shipped this version once. The one-pass stock function, with one wrong starting value.

```python
def best_wrong(prices):
    low = 0
    best = 0
    for p in prices:
        low = min(low, p)
        best = max(best, p - low)
    return best

print(best_wrong([7, 1, 5, 3, 6, 4]))
print(best_wrong([7, 6, 4, 3, 1]))
print(best_wrong([3, 1, 4]))
```

It prints 7, 7 and 4. The right answers are 5, 0 and 3. The bug is the starting value: low begins at 0, a price that never existed, so every price looks like profit above a free buying day. The code has the right shape and the wrong floor, and no test that only checks rising prices catches it.

The narration catches it in one sentence: on a list that only falls, the answer is zero. That sentence forces you to run the falling list, and the falling list is where the zero floor dies. Keep the slow version in your file as the check, and print both answers side by side.

Your turn. Take a problem where you already know the fast answer, write the brute force anyway, and run both on one small input and one large one. The moment they disagree you have found either a bug or a case your fast version never considered.
