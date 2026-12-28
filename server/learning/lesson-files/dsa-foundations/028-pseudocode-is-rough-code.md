title: Pseudocode is rough code
slug: pseudocode-is-rough-code
kind: reading
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

The second drawing is the same flow as numbered lines of English, which is what people mean by pseudocode.

```text
1. read a
2. read b
3. sum = a + b
4. print sum
```

The name says what it is. Pseudo means rough, code means code, so pseudocode is rough code: the shape of the program before the syntax arrives. You could write it as read a, read b, set sum to zero, add a and b, print sum, and it would be equally correct, because both give the same answer on every input. Two rules cover all of it. Each line does one thing, and the order is visible.

Here is the test we use. Hand the listing to someone who has never written Python. If they can follow it and tell you what it prints, it is pseudocode. If they ask what a colon means, it is code with the syntax filed off.

Write those four lines for the divisors problem before the next lesson. Start with read N, then decide the loop line, then the test inside it, then the print. Keep it to four lines and no Python. When you reach the code lesson, compare your four lines with the program you write. If the program has a line your pseudocode does not, one of the two is missing a step, and it is usually the pseudocode.
