title: Two questions that tell you to look
slug: two-questions-that-tell-you-to-look
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

I'm Aryan, and this chapter is mine. Dynamic programming is usually taught from the table, because a table fits on a whiteboard. That is also why people can reproduce the one problem they were shown and nothing else. The table is the last thing we write.

Two questions tell you to look. Does the problem hand you a choice at every step, take this or leave it, cut here or further along? And what shape is the answer: a best, a count of ways, or a yes or no?

Ask both of three problems. The largest number in a list. The number of paths from the top left of a grid to the bottom right, moving only right and down. The cheapest such path when every cell has a price.

```python
numbers = [3, 1, 4, 1, 5]
best = numbers[0]
for x in numbers[1:]:
    best = max(best, x)
print(best)  # 5
```

The first is not one of these. There is a choice of sorts, but the loop visits each number once and never asks again. The other two are. One wants a count and one wants a best, and they share a recursion with different arithmetic where the answers join.

> Both questions are hints, not proof. A choice at every step with no repeated subproblem is just a recursion.

Your turn. Take three problems you have solved and ask both questions of each. Write the choice and the shape of the answer for every one. The problem you cannot answer both for is not one of these, and knowing that before you start is worth twenty minutes of guessing.
