title: Count the calls before you believe the waste
slug: count-the-calls-before-you-believe-it
kind: reading
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

Before you believe the waste, count it. The same recursion, with one counter that goes up on every call.

```python
grid = [[5, 8, 6], [2, 7, 9], [3, 4, 1]]
count = 0
def cheapest(i, j):
    global count
    count += 1
    if i == 2 and j == 2: return grid[i][j]
    d = cheapest(i + 1, j) if i < 2 else float("inf")
    r = cheapest(i, j + 1) if j < 2 else float("inf")
    return grid[i][j] + min(d, r)
cheapest(0, 0); print(count)  # 19
```

Nineteen calls to fill nine cells. The corner is computed six times, because every path ends there and there are six paths. The cell with the most choices is not the expensive one: the centre, with two ways in, is computed twice.

Every path is n minus 1 downs and m minus 1 rights, so the number of paths is n plus m minus 2, choose n minus 1. For three by three that is six. For twenty by twenty it is 35,345,263,800, and at a billion calls a second that is a year of computing on a grid thirty cells wide.

Your turn. Run the counter on a four by five grid and predict the total before you look. Then predict the number of paths with the binomial formula and check that the corner's count matches it. If the two disagree, one of your numbers is a guess, and the disagreement is the lesson.
