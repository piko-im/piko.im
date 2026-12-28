title: The duplicate that was never next to itself
slug: duplicate-never-next-to-itself
kind: reading
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: cost-and-complexity
unit_title: COST AND COMPLEXITY
unit_position: 4
unit_level: beginner

The problem: does this list contain the same value twice? I wrote the first version of this check, and it compares each item with the item after it, stopping when the two match.

```python
def has_duplicate(items):
    for i in range(len(items) - 1):
        if items[i] == items[i + 1]:
            return True
    return False

print(has_duplicate([1, 1, 2]))
print(has_duplicate([1, 2, 1]))
```

It prints True, then False. Three items, two comparisons, one wrong answer, because the pair of 1s was never put side by side.

The thought that keeps this version alive is that you tested it on [1, 1, 2], where the duplicate happens to be adjacent. That is not a careless thought, it is the default one, and the test that passed is why it ships. I would rather you meet it on three numbers than on a deadline. Ask which input would have caught it: any list where the copies are not neighbours, such as [1, 2, 1] or [3, 4, 5, 3].

Take the version above and write three inputs that would have caught it. Keep them, because the next lesson asks you to fix the function.
