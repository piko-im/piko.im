title: The array read backwards
slug: the-array-read-backwards
kind: reading
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: prefix-sums
unit_title: PREFIX SUMS
unit_position: 8
unit_level: beginner

Every use so far is a read: many questions, one week. There is a second use where the week is the thing being written: many updates over ranges, one read at the end.
Say Margin starts with a week of zeros and receives instructions of the form add v minutes to every day from l to r. The direct version writes every day in every range. The trick is to write the difference instead: add v at l and subtract v at r plus one. One pass of running totals at the end turns the differences back into the week.
```python
def apply_direct(n, updates):
    a = [0] * n
    writes = 0
    for l, r, v in updates:
        for i in range(l, r + 1):
            a[i] += v
            writes += 1
    return a, writes
 
def apply_diff(n, updates):
    d = [0] * (n + 1)
    writes = 0
    for l, r, v in updates:
        d[l] += v
        d[r + 1] -= v
        writes += 2
    a = [0] * n
    running = 0
    for i in range(n):
        running += d[i]
        a[i] = running
        writes += 1
    return a, writes
```
```python
 
small = [(0, 4, 2), (3, 7, 1), (5, 9, 3)]
print(apply_direct(30, small)[0] == apply_diff(30, small)[0])   # True
print(apply_direct(30, small)[1], apply_diff(30, small)[1])     # 15 36
```
> A prefix array turns a range read into two point reads, and a difference array turns a range write into two point writes.
Three short ranges on thirty days: the direct version writes fifteen days and the difference version writes thirty-six, so the trick loses. Twenty ranges of about fifty thousand days on a hundred thousand: the direct version writes nine hundred and two thousand and the difference version writes a hundred thousand and forty. The counts decide which version you write.
Run the two versions on the same twenty updates over a week of fifty days and check that the arrays match. Then print the first ten values of the difference array before the running total, and say why those numbers are not the week.
