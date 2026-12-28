title: Counting bits, and the loop that never ends
slug: counting-bits-and-the-loop-that-hangs
kind: reading
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: bit-manipulation
unit_title: BIT MANIPULATION
unit_position: 24
unit_level: beginner

The clearing loop from the last lesson is the version to write. The version in every C tutorial shifts instead, and in Python it never stops on a negative number.

```python
def count_bits(n):
    count = 0
    while n:
        n &= n - 1
        count += 1
    return count

print(count_bits(13))
print((13).bit_count())
```

What it prints:

```text
3
3
```

One pass per set bit, not per bit position, and the built-in agrees. The built-in is faster because it is written in C.

Now hand both versions -1. In C the shift fills with zeros and the loop ends after 32 passes. Python has no width to fill, so -1 shifted right is still -1. The clearing loop does not save you: -1 & -2 is -2, -2 & -3 is -4, and every pass removes one bit and leaves another above it, forever.

> Put a counter in your scratch loops. A loop that hangs costs you the terminal, and the guard costs one line.

```python
print((-1) & 0xFFFFFFFF)
print(((-1) & 0xFFFFFFFF).bit_count())
print((-1).bit_count())
```

What it prints:

```text
4294967295
32
1
```

The mask is the fix. It makes the number a fixed width first, so both loops terminate: -1 masked is 4294967295, which has 32 set bits. The last line is Python deciding for you, because bit_count on a negative counts the ones in its absolute value. Two questions, two answers, and the language will not say which one you asked.

Your turn. How many passes does count_bits(255) make, and why that many? Eight, because 255 is eight ones and each pass removes exactly one.
