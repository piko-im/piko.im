title: Build once, subtract forever
slug: build-once-subtract-forever
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: prefix-sums
unit_title: PREFIX SUMS
unit_position: 8
unit_level: beginner

I am Aryan. Margin keeps the week as an array of minutes, one per day, and the reader keeps asking the same question: how many minutes from Monday to Thursday. Slicing the week and adding it up pays for the same additions every time the question is asked.
A prefix array pays once. Position i holds the total of everything before i, so any range becomes one subtraction.
```python
def build_prefix(a):
    p = [0]
    for x in a:
        p.append(p[-1] + x)
    return p
 
def range_sum(p, l, r):
    return p[r + 1] - p[l]
 
p = build_prefix([3, 1, 4, 1, 5])
print(p)                    # [0, 3, 4, 8, 9, 14]
print(range_sum(p, 1, 3))   # 6
print(range_sum(p, 0, 4))   # 14
```
The prefix array has one more slot than the input. The range from 1 to 3 is 1 plus 4 plus 1, which is 6, and it comes out as 9 minus 3.
> The leading zero is part of the structure, not decoration: with p[0] at zero, the sum from the first day to any day uses the same formula as every other range.
Build the prefix array for eight days of minutes and answer four ranges with the same expression: the first day alone, days two to five, the whole week, and the last day alone. If any of the four needs a special case, your prefix array is wrong.
