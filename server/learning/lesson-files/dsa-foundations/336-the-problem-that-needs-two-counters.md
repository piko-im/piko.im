title: The problem that needs two counters
slug: the-problem-that-needs-two-counters
kind: reading
position: 10
track: dsa-foundations
track_title: DSA Foundations
unit: bit-manipulation
unit_title: BIT MANIPULATION
unit_position: 24
unit_level: beginner

A second bug in Margin's sync writes every session id three times, and one id was written once before the retry gave up. Xor cancels pairs, so the one-line answer from earlier is gone.

Two variables replace one. Think of them as two bits of a counter for every bit position, holding how many times that bit has been seen modulo three: ones marks the positions seen once, twos the positions seen twice. The third sighting clears both, and what is left in ones is the value that appeared once.

```python
def single_number_three(nums):
    ones = 0
    twos = 0
    for x in nums:
        ones = (ones ^ x) & ~twos
        twos = (twos ^ x) & ~ones
    return ones

print(single_number_three([2, 2, 3, 2]))
print(single_number_three([0, 1, 0, 1, 0, 1, 99]))
```

What it prints:

```text
3
99
```

Trace one bit. The first sighting puts it in ones. The second moves it to twos and clears ones. The third clears both. A bit seen once ends in ones and stays there.

> The extra variable is the whole difference. If you can say why the second counter is needed, you understood the first version.

The cost is the same as the pair version, O(n) time and O(1) space. The answer only comes from knowing what the first version was doing, which is why this problem is the follow-up and not a new trick.

Your turn. After a bit has been seen twice, which variable holds it? twos, and the third sighting clears it.
