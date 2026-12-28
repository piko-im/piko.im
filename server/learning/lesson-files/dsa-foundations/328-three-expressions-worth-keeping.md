title: Three expressions worth keeping
slug: three-expressions-worth-keeping
kind: reading
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: bit-manipulation
unit_title: BIT MANIPULATION
unit_position: 24
unit_level: beginner

A list where every value appears twice except one, and the odd one out can be found without a counter. Three expressions do that kind of work.

Clearing the lowest set bit is x & (x - 1): subtracting one turns the lowest 1 into a 0 and the bits below it into 1s, so the and wipes exactly that one. Isolating it is x & -x, which leaves exactly one bit in common with x. The first one, repeated, walks the set bits without scanning the zeros.

The third is not an expression. Xor with itself is zero, and xor is associative and commutative, so pairs cancel. One pass over the list leaves the value that had no pair.

```python
def single_number(nums):
    result = 0
    for x in nums:
        result ^= x
    return result

print(single_number([4, 1, 2, 1, 2]))
print(single_number([7]))
```

What it prints:

```text
4
7
```

The two 1s and the two 2s cancelled, and 4 is what is left. The second call has no pairs at all. O(n) time, O(1) space, and no other O(1)-space answer exists, which is why the problem keeps getting asked.

Your turn. What does 40 & -40 give, and which of the three tricks is it? 40 is 101000, so the answer is 8, and it is the isolating trick.
