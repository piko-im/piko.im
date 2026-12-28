title: What the build costs
slug: what-the-build-costs
kind: reading
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: prefix-sums
unit_title: PREFIX SUMS
unit_position: 8
unit_level: beginner

A prefix array is not free. It costs one pass to build and one slot per day of memory, and a single question does not pay that back.
The count decides it. Ask q questions over ranges of length L, and adding each range up costs q times L while the prefix costs n plus q, so the prefix wins once q passes about n divided by L. For a week of 200,000 minutes that is 22,222 questions at ranges of ten days, 200 at ranges of a thousand, and 4 at ranges of fifty thousand.
```python
def build_prefix_counted(a):
    p = [0]
    adds = 0
    for x in a:
        p.append(p[-1] + x)
        adds += 1
    return p, adds
 
def range_sum_counted(a, left, right):
    total = 0
    adds = 0
    for i in range(left, right + 1):
        total += a[i]
        adds += 1
    return total, adds
 
a = list(range(200000))
p, build_adds = build_prefix_counted(a)
_, query_adds = range_sum_counted(a, 0, 99999)
print(build_adds, query_adds, build_adds // query_adds)   # 200000 100000 2
```
What the count does not tell you is where the clock crosses over, because the build is a loop of interpreted additions and the scan is a slice and a sum written in C. Two hundred thousand additions to build against a hundred thousand for one wide question, and the clock will disagree with that count on any machine that runs C faster than Python.
Work out the number of questions needed to pay for the build on a week of 200,000 minutes, for ranges of 10, 1,000 and 50,000 days. Write the three numbers down, then check them against the arithmetic above.
