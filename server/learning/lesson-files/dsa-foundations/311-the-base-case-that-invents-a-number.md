title: The base case that invents a number
slug: the-base-case-that-invents-a-number
kind: reading
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

The recursion is right, and here is the version you will write first, because telling a blocked move that it costs nothing feels harmless.

```python
grid = [[5, 8, 6], [2, 7, 9], [3, 4, 1]]
def cheapest(i, j):
    if i == 3 or j == 3:
        return 0
    if i == 2 and j == 2:
        return grid[i][j]
    return grid[i][j] + min(cheapest(i + 1, j), cheapest(i, j + 1))
print(cheapest(0, 0))  # 10
```

It prints 10. Ten is not a path. It is 5 plus 2 plus 3 and then a free step off the bottom of the grid, because the function was told that walking out of the grid costs nothing. A number was invented, the way starting a largest at zero invents one, and the program handed it back as an answer.

A move that is not allowed has to cost more than any real move, which is what float of infinity is doing in the correct version. When you write a base case, ask what it means when it is reached by accident.

Your turn. Take a two by two grid of ones. Work out what the wrong base case prints and what the right answer is, on paper, before you run either version. Then run both. The gap between them is the price of one invented number, and it is worth seeing once.
