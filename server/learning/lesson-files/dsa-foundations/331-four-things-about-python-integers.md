title: Four things about Python integers
slug: four-things-about-python-integers
kind: quiz
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: bit-manipulation
unit_title: BIT MANIPULATION
unit_position: 24
unit_level: beginner

Four things about Python integers, all of them from the last three lessons.

There is no fixed width, so nothing wraps at 32 or 64 bits, and a negative number behaves as if it had infinitely many leading ones. That is why a loop that shifts right until the number is zero never finishes on a negative input, and why the clearing loop, x & (x - 1), does not finish either. The mask 0xFFFFFFFF gives a number a width, and then both loops end. -1 masked is 4294967295, with 32 set bits.

bit_count on a negative number counts the ones in its absolute value.

The clearing loop runs once per set bit. Shifting runs once per bit position.

```quiz
? What does ~13 print in Python?
- 2
+ -14
- -13
- 13
! Flipping every bit of 13 gives minus 14, because Python's integers are signed and have no fixed width to wrap at.
? Which input makes the clearing loop, x & (x - 1), run forever?
- 0
- 255
- 4294967295
+ -1
! A negative number has infinitely many set bits, so each pass removes one and leaves another above it.
? What does (-1).bit_count() return?
+ 1
- 32
- 0
- -1
! bit_count on a negative number counts the ones in its absolute value, so it answers a different question from the masked count.
? A streak row holds 100. How many passes does the clearing loop make over it?
- 7
- 100
+ 3
- 32
! 100 is 1100100, so there are three set bits and the loop runs once per set bit.
```
