title: What the chapter leaves you with
slug: what-the-chapter-leaves-you-with
kind: quiz
position: 12
track: dsa-foundations
track_title: DSA Foundations
unit: bit-manipulation
unit_title: BIT MANIPULATION
unit_position: 24
unit_level: beginner

Three expressions do the work in this chapter: x & (x - 1) clears the lowest set bit, x & -x isolates it, and xor cancels pairs.

A mask is a set written as one integer, so it can be the state of a problem where the question is which things have been used, and the number of bits set is how far along you are. Enumerating subsets costs n times 2 to the n, and the assignment table costs the same, against n factorial for the brute force.

The single number with three copies needs two counters, because one counter cannot tell a single sighting from three.

```quiz
? Which expression isolates the lowest set bit of x?
- x & (x - 1)
- x | (x - 1)
+ x & -x
- x ^ (x - 1)
! Minus x is the complement plus one, which leaves exactly one bit in common with x, and that bit is the lowest one.
? In the assignment table, what does the mask hold?
+ the topics already taken
- the cost so far
- the day you are on
- the number of days left
! The set of used topics is what the next cost depends on, and the number of bits set gives the day, so the mask alone is the state.
? Why does the problem with three copies of every value need two counters?
- one counter is enough, because xor cancels pairs
+ one counter cannot tell a single sighting from three
- three counters, one per copy
- none, because bit_count is enough
! A single counter loses the difference between one sighting and three, so a second counter tracks the second sighting and the third clears both.
? Five items. How many subsets does the mask enumeration produce?
- 5
- 10
- 25
+ 32
! Every subset is a mask from 0 to 2 to the 5 minus 1, which is 32 values including the empty set.
```
