title: The same trick with remainders
slug: the-same-trick-with-remainders
kind: reading
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: prefix-sums
unit_title: PREFIX SUMS
unit_position: 8
unit_level: beginner

One more shape, because the idea is not about sums: count the stretches whose total is divisible by k.
A stretch is a multiple of k exactly when its two prefixes leave the same remainder when divided by k. So keep a count of the remainders seen, and add the count of the current remainder at each step.
```python
def divisible_stretches(nums, k):
    counts = {0: 1}
    running = 0
    total = 0
    for x in nums:
        running = (running + x) % k
        total += counts.get(running, 0)
        counts[running] = counts.get(running, 0) + 1
    return total
 
print(divisible_stretches([4, 5, 0, -2, -3, 1], 5))   # 7
print(divisible_stretches([5], 5))                    # 1
```
> The structure is the dictionary from the last lesson with one word changed, from the value to the remainder.
Seven stretches in the first week divide by five, and the second week has one. The only change from the last lesson is what counts as the same, and checking against the slow version is how you know the change was the only one.
The general lesson is worth more than either problem. A prefix is any running value you can undo by subtraction or by an inverse: sums, remainders, counts of ones and zeros, xor. When a question is about consecutive stretches and a quantity that combines left to right, ask whether that quantity can be undone.
Take the week 4 5 0 -2 -3 1 and find the seven stretches that divide by five by hand. Then run the function and check your list against the count.
