title: Deciding what a state is
slug: deciding-what-a-state-is
kind: reading
position: 10
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

Every problem in this chapter is easy once the state is named, and naming the state is the work. The number you want is usually not the state. The state is what the answer at one point depends on.

Houses in a row, each with some money in it, and you may not take two houses next to each other. The number you want is the best total. The state cannot be just the house number, because whether you may take this house depends on whether you took the last one.

```python
money = [2, 7, 9, 3, 1]
take, skip = 0, 0
for m in money:
    take, skip = skip + m, max(skip, take)
print(max(take, skip))  # 12
```

Twelve is houses one, three and five. Two numbers carried forward: the best total if the last house was taken, and the best total if it was not. That is the whole state, and it fits in two variables.

> The state is the smallest thing the next step has to know. If you cannot say it in one sentence, you are still describing the answer.

Your turn. The same houses, but now you may not take three in a row. Work out on paper what the state has to carry, then write the loop. The answer for this row of houses is 13. If your first attempt prints something else, the state was too small, and finding which case it forgot is the whole exercise.
