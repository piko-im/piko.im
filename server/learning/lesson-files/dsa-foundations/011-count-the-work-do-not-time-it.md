title: Count the work, do not time it
slug: count-the-work-do-not-time-it
kind: reading
position: 10
track: dsa-foundations
track_title: DSA Foundations
unit: what-an-algorithm-is
unit_title: WHAT AN ALGORITHM IS
unit_position: 0
unit_level: beginner

Two programs can print the same numbers and cost wildly different amounts. Prefix averages make the point: element j of the output is the average of the first j + 1 numbers. One version re-sums the prefix every time. The other carries a running total and adds each number once.

Count the additions instead of reaching for a stopwatch. For five numbers, the re-summing version does this:

```python
adds = 0
for j in range(5):
    for k in range(j + 1):
        adds += 1
print(adds)
```

```text
15
```

The running-total version does five. Same output, fifteen additions against five, and the gap grows with the square of the input while the answers never change.

The mistake: trusting the shape of the code. Two nested loops and one loop can print the same thing and cost wildly different amounts. The count is what tells them apart, and the count is something you can do on paper before you run anything.
