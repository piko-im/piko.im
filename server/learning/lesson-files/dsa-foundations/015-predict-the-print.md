title: Predict the print
slug: predict-the-print
kind: quiz
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: the-machine-under-the-code
unit_title: THE MACHINE UNDER THE CODE
unit_position: 1
unit_level: beginner

A name is a label. Two labels on one list mean one list, and a change made through either label is visible through the other.

Two operators look alike and do different jobs. b = b + [3] builds a new list and puts b on it, so a stays on the old one. b += [3] changes the list b already points at, so a grows with it.

The is operator asks about identity: two names with the same id are two names for one object. The == operator asks about value: two equal strings can still be two objects, and Python keeps one object for small integers, which is why two 256s are identical and two 257s are not.

> One character separates = + from +=, and it is the difference between a copy and a change.

```quiz
? a = [1, 2], then b = a, then b.append(3). What does print(a) show?
- [1, 2]
- [3]
+ [1, 2, 3]
- [1, 2, 3, 3]
! a and b are two names for one list, so the append through b lands in the list a points at.
? a = [1, 2], then b = a, then b = b + [3]. What does print(a) show?
- [1, 2, 3]
+ [1, 2]
- [3]
- TypeError
! b + [3] builds a new list, so the name b moves to it and the original list keeps only the name a.
? a = [1, 2], then b = a, then b += [3]. What does print(a) show?
+ [1, 2, 3]
- [1, 2]
- [3]
- [1, 2, 3, 3]
! += changes the list in place, and both names still point at that one list.
? Which operator asks whether two names point at the same object?
- ==
+ is
- id
- type
! is compares identity. == compares values, and id returns the number of an object rather than comparing two names.
```
