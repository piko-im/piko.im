title: Counting sort, and the negative that comes back wrong
slug: counting-sort-and-negatives
kind: reading
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: sorting
unit_title: SORTING
unit_position: 12
unit_level: beginner

I'm Aryan. If your keys are small integers in a known range, you do not need to compare anything. Count how many of each key exist, then write them out in order.

```python
def counting_sort(a, max_value):
    counts = [0] * (max_value + 1)
    for x in a:
        counts[x] += 1
    out = []
    for value, count in enumerate(counts):
        out.extend([value] * count)
    return out

print(counting_sort([4, 1, 4, 0, 2], 4))
print("with a negative:", counting_sort([3, -1, 2], 3))
```

```
[0, 1, 2, 4, 4]
with a negative: [2, 3, 3]
```

The second line should have been [-1, 2, 3]. Python read counts[-1] as the last slot, so the minus one was counted as a 3. No exception, no warning, and the length is right, so a test that checks the length passes. This is the bug I spent a night on, and the reason I now print the sorted list next to sorted() on the same data before believing either one.

Cost is O(n + k) time and O(k) space for k possible values. For ages between 0 and 120 this is the fastest sort you can write. For 64-bit integers the array would be larger than the memory you have, which is why counting sort lives in problems about scores and letter counts and not in libraries.

A float raises TypeError, and a max_value of a billion allocates a billion slots before it counts anything.

> Counting sort is the sort that beats the floor in the earlier lesson, and the price is memory proportional to the range of keys, not to the number of items.

Add an offset so the sort accepts negatives, and check the fix on [3, -1, 2] with a range from -1 to 3. Then feed it a list where every key is the same value and a list where the keys span the whole range, and print both results next to sorted() on the same data. When the two disagree, you have found a slot the count array does not cover, which is the failure this sort hides best.
