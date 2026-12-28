title: The ladder, with sizes on it
slug: the-ladder-with-sizes
kind: quiz
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: cost-and-complexity
unit_title: COST AND COMPLEXITY
unit_position: 4
unit_level: beginner

The order names mean nothing until a size sits beside them. At a million items a linear pass is 1,000,000 steps, n log n is about 20,000,000, and n squared is 1,000,000,000,000. At 100 million bare steps a second, that is a hundredth of a second, a fifth of a second, and about three hours.

The last row settles arguments. Two to the n at a million items is a number with 301,030 digits, which no machine will ever reach. Anything with n to a fixed power is polynomial, and for the small powers in this book that is what efficient means, while 2 to the n leaves every polynomial behind.

One warning about the time column. It assumes a fast machine doing nothing but add. Real code with function calls runs ten to fifty times slower per step, so read those times as a shape and not as a promise about your laptop.

```quiz
? At a million items, roughly how many steps does n log n take?
- 20,000
+ 20,000,000
- 1,000,000
- 1,000,000,000,000
! A million items multiplied by the twenty doublings it takes to reach a million gives about twenty million steps.
? Which of these grows faster than any polynomial?
- n squared
- n cubed
- n to the hundredth
+ 2 to the n
! A fixed power of n stays polynomial however large the power is, while 2 to the n leaves every one of them behind.
? n squared at a million items, on a machine doing 100 million steps a second, takes about how long?
- a hundredth of a second
- a fifth of a second
+ three hours
- it never finishes
! A million squared is a trillion steps, and a trillion divided by a hundred million is about ten thousand seconds.
? What is the one assumption behind the time column?
- your laptop's measured speed
+ 100 million bare steps a second
- one step per second
- the fastest machine ever built
! The column divides step counts by a fixed rate, which is why the times show a shape rather than a promise.
```
