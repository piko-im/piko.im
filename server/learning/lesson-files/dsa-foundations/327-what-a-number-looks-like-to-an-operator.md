title: What a number looks like to an operator
slug: what-a-number-looks-like-to-an-operator
kind: reading
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: bit-manipulation
unit_title: BIT MANIPULATION
unit_position: 24
unit_level: beginner

In binary, 13 is 1101, which is 8 plus 4 plus 1. Each position is a power of two, and the operators work on those positions in parallel, column by column. That is the whole method for reading them, and it is the one I use when someone else's code looks like a trick.

```python
a, b = 0b1101, 0b1011
print(a & b)
print(a | b)
print(a ^ b)
print(a << 1)
print(a >> 1)
```

What it prints:

```text
9
15
6
26
6
```

Nine is 1001, the positions where both numbers have a one. Fifteen is 1111, where either does. Six is 0110, where they differ, which is what xor means. Twenty-six is 13 doubled, and the last six is 13 halved with the remainder dropped.

> Line the binary up in columns before you read any of these. The operators never see the number, only the columns.

The row that surprises people is not in that output. ~13 is -14, not 2. Python's integers are signed and unbounded, so flipping every bit of 13 gives minus 14, and in C the same expression gives a large positive number. I have been caught by that difference more than once.

Your turn. Work out 12 & 10, 12 | 10 and 12 ^ 10 in binary before you run anything. 12 is 1100 and 10 is 1010, so the answers are 8, 14 and 6.
