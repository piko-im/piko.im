title: A float keeps the loop running
slug: a-float-keeps-the-loop-running
kind: quiz
position: 16
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

The loop that peels digits has one version that never ends. Here it is, with the division written with one slash.

```python
def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n = n / 10
    return total
```

Run it with 4726 and be ready to interrupt the process. n becomes 472.6, then 47.26, then 4.726, and every one of those is still greater than 0, so the question keeps saying yes.

The total does something strange on the way. 4.726 % 10 is 4.726, because the remainder of a number smaller than 10 is the number itself, so the total climbs by a fraction on every pass instead of adding digits.

Two fixes are possible and only one is honest. n = n // 10 keeps the number an integer and the loop terminates. int(n / 10) also works and hides a float conversion inside a loop that had no business making one. Use the two slashes.

Three questions follow.

```quiz
? Why does the loop never stop?
- The total is a float and the question compares it with 0
+ n / 10 gives a float that stays above zero
- n is never assigned a new value
- The condition should compare n with 1
! Dividing by ten with one slash gives a positive float, and a positive float divided by ten stays positive, so n never reaches 0.
? Which single change makes the loop stop?
- total = int(total) inside the loop
- Change the question to while n >= 0
+ Write n = n // 10 instead of n = n / 10
- Return total inside the loop
! Two slashes keep n a whole number, and the digits run out at 0, which the question then rejects.
? While the broken loop runs, what does total do?
- It stays at 0
- It counts the digits
- It grows by 10 on every pass
+ It climbs by a fraction on every pass
! Each remainder is the whole remaining number once n drops below 10, so the total keeps rising by a fractional amount instead of adding up digits.
```
