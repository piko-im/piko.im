title: Every subset is a mask
slug: every-subset-is-a-mask
kind: reading
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: bit-manipulation
unit_title: BIT MANIPULATION
unit_position: 24
unit_level: beginner

Every subset of n items is an integer from 0 to 2 to the n minus 1. Count up to that limit and each number names one subset: the bits that are set are the items in it. That is the whole enumeration, and it needs no recursion.

```python
def subsets(items):
    n = len(items)
    out = []
    for mask in range(1 << n):
        out.append([items[i] for i in range(n) if mask >> i & 1])
    return out

print(subsets([1, 2, 3]))
```

What it prints:

```text
[[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]
```

Eight subsets for three items, in the order the masks count.

> The mask is an index. That is why it turns up in dynamic programming: a set small enough to fit in an integer is a set small enough to be a row in a table.

The cost is n times 2 to the n, which is fine up to about twenty items and hopeless past thirty. At twenty items the enumeration has about a million subsets, and at thirty it has a billion. The reason to learn it is not the subsets. It is that the mask becomes the state in the next lesson, where which items have been used is the question.

Your turn. How many subsets does a five-item list have, and what is the largest mask? Thirty-two, and 11111, which is 31.
