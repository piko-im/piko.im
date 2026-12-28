title: Counting the stretches that add up
slug: counting-the-stretches-that-add-up
kind: reading
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: prefix-sums
unit_title: PREFIX SUMS
unit_position: 8
unit_level: beginner

I am Pranjal, and this is the lesson where one sentence replaces a loop. The slow answer tries every start and walks to the end, which is quadratic, and it repeats the same additions at every start.
The replacement is one sentence. A stretch from i plus one to j sums to k exactly when the prefix at j minus the prefix at i is k, which is the same statement as the prefix at i being the prefix at j minus k. So walk the week once, keep a count of every prefix value seen, and at each step ask how many earlier prefixes equal the running total minus k.
```python
def count_stretches(a, k):
    seen = {0: 1}
    running = 0
    total = 0
    for x in a:
        running += x
        total += seen.get(running - k, 0)
        seen[running] = seen.get(running, 0) + 1
    return total
 
print(count_stretches([1, 1, 1], 2))     # 2
print(count_stretches([3], 3))           # 1
print(count_stretches([1, -1, 1], 1))    # 3
```
> Without the zero entry in the dictionary, every stretch that starts at the first day disappears from the count.
The third example is the one to keep. The negative day makes the running total repeat, and each repeat is another stretch, which is why this works where a sliding window does not. A window assumes that shrinking lowers the total, and a prefix sum does not care about sign.
Count the stretches of 1 2 3 that add to 3 by hand, then run the function on that week and check your count. Then add one negative day to the end and say what changes.
