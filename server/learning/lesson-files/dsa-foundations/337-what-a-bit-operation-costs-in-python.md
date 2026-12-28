title: What a bit operation costs in Python
slug: what-a-bit-operation-costs-in-python
kind: reading
position: 11
track: dsa-foundations
track_title: DSA Foundations
unit: bit-manipulation
unit_title: BIT MANIPULATION
unit_position: 24
unit_level: beginner

A bit operation is constant time only while the numbers stay small. A Python integer is an object holding an array of machine words, and an and of two k-bit numbers touches every word of both, so the cost grows with the width.

```python
import time

small_a, small_b = 0xDEADBEEF, 0x12345678
big_a = (1 << 200000) - 1
big_b = (1 << 200000) - 12345

def timeit(fn, n):
    t0 = time.perf_counter()
    for _ in range(n):
        fn()
    return (time.perf_counter() - t0) / n

print(round(timeit(lambda: small_a & small_b, 200000) * 1e9, 1), "ns")
print(round(timeit(lambda: big_a & big_b, 200) * 1e9, 1), "ns")
print(round(timeit(lambda: big_a >> 1, 200) * 1e9, 1), "ns")
```

What it prints:

```text
43.9 ns
1925.3 ns
5401.2 ns
```

The numbers are this machine's and yours will differ. What carries over is the shape: the wide and is about forty times slower than the narrow one on a number six thousand times wider, and the shift costs more again because it moves every word.

> Never optimise a bit trick before the number is wide. Under 2 to the 63 the whole operation is one machine word and the difference is noise.

Where this chapter says constant, it means constant in the width. Every count here is a count of bit operations, each costing O(k) for a k-bit number, so a loop over the set bits of a huge number is not the same animal as the same loop on a small one.

Your turn. One bit is set at position 200,000. How many passes does the clearing loop make, and how wide is each pass? One pass, and each pass touches about 200,000 bits.
