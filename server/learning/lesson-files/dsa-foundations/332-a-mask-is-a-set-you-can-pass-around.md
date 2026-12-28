title: A mask is a set you can pass around
slug: a-mask-is-a-set-you-can-pass-around
kind: reading
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: bit-manipulation
unit_title: BIT MANIPULATION
unit_position: 24
unit_level: beginner

A mask is an integer used as a set of booleans. Bit i is present when (mask >> i) & 1 is 1, so an integer is a set of small positions, and the set operations are the bit operations. Adding element x is an or with 1 shifted left by x. Removing it is an and with the complement of that bit. Testing is an and with the bit itself. Union is or, intersection is and, difference is a & ~b.

```python
mask = 0
mask |= 1 << 3
mask |= 1 << 5
print(mask, bin(mask))
print(bool(mask & (1 << 3)), bool(mask & (1 << 4)))
mask &= ~(1 << 3)
print(mask, bool(mask & (1 << 3)))
mask ^= 1 << 5
print(mask)
```

What it prints:

```text
40 0b101000
True False
32 False
0
```

Adding 3 and 5 gives 101000, which is 32 plus 8. Removing 3 clears that bit and leaves 32. Toggling 5 flips it off, and the mask is empty again.

> Test membership with a bool only when you print it. Inside an if, the number is already the answer.

The reason to use this instead of a Python set is not speed. It is that a mask is a single integer, so it can be an index into an array, a key in a dictionary, or one field of a state. Margin keeps a week's streak row this way for exactly that reason.

Your turn. Start from an empty mask, add element 0 and element 4, and give the mask in binary and in decimal. 0b10001, which is 17.
