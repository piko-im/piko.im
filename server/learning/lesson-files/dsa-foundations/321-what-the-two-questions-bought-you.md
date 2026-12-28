title: What the two questions bought you
slug: what-the-two-questions-bought-you
kind: reading
position: 14
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

The chapter began with two questions. Does this problem get smaller the same way more than once, and is the answer to a smaller piece reused by more than one larger piece. Everything after that was bookkeeping.

The bookkeeping has an order, and the order is the method. Write the recursion that recomputes. Count the calls, so the waste stops being an opinion. Add a memory in three lines and watch the count fall. Write the table out, so you can see the arrows. Then name the state in one sentence, and the table fills itself.

```python
memo = {0: 1, 1: 1}
def ways(n):
    if n not in memo:
        memo[n] = ways(n - 1) + ways(n - 2)
    return memo[n]
print(ways(10), len(memo))  # 89 11
```

Eleven states for a question that a naive recursion would ask hundreds of times, and the dictionary is the whole memory.

Recognition is the part you cannot get from a formula. A small thing computed again and again. A row where you take or skip each item. An amount built from smaller amounts. When one of those appears, you already know the two questions to ask.

Your turn. Take the longest increasing subsequence and write the memoised recursion for it, not the loops. Then count the states it computes for a list of ten numbers. The number will be larger than the list, and being able to say why is the last thing this chapter asks of you.
