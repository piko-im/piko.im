title: Insertion sort, the one your hands already know
slug: insertion-sort-your-hands-know
kind: reading
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: sorting
unit_title: SORTING
unit_position: 12
unit_level: beginner

Take a hand of cards. Your left hand stays sorted, and with your right hand you pick up the next card and slide it left until it sits after every smaller card.

The code is that picture. Lift the value out, which leaves a gap. Shift bigger values right into the gap, so the gap walks left. Stop at a smaller value or at the front of the list, then drop the lifted value into the gap.

```python
def insertion_sort(a):
    a = a[:]
    comparisons = 0
    moves = 0
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0:
            comparisons += 1
            if a[j] <= key:
                break
            a[j + 1] = a[j]
            moves += 1
            j -= 1
        a[j + 1] = key
    return a, comparisons, moves

for data in ([4, 2, 7, 1], [1, 2, 4, 7], [7, 4, 2, 1]):
    print(data, "->", insertion_sort(data))
```

```
[4, 2, 7, 1] -> ([1, 2, 4, 7], 5, 4)
[1, 2, 4, 7] -> ([1, 2, 4, 7], 3, 0)
[7, 4, 2, 1] -> ([1, 2, 4, 7], 6, 6)
```

Read the second line. Sorted input costs three comparisons, one per card, and no moves. The reversed list costs six, which is every pair. That is n(n minus 1) divided by 2, so this sort is quadratic in the worst case and close to linear in the best.

The condition j >= 0 is doing two jobs. It stops the walk at the front, and it is the only thing keeping you from reading a[-1], which in Python is the last item rather than an error.

> Nearly sorted data is common: a log file with three new lines, a list with a few swapped pairs. Insertion sort is right there and wrong on shuffled input.

Run the three lists above, then predict the comparison count for [3, 1, 2] before you run it and check. After that, time the same function on a thousand random numbers and on a thousand numbers that are already in order, and write the two times down. The second should be far smaller, and seeing that gap is the point of the next lesson, where the same measurement decides which sort a library uses.
