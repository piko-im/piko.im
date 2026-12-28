title: A narration where the test finds the bug
slug: a-narration-where-the-test-finds-the-bug
kind: reading
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: working-through-a-problem-out-loud
unit_title: WORKING THROUGH A PROBLEM OUT LOUD
unit_position: 21
unit_level: beginner

The problem: given a list of numbers and a number k, count the pairs of positions whose values differ by exactly k.

> I want pairs of positions, not pairs of values, where the difference is k. A position cannot pair with itself. Brute force is every pair, n squared over two. The waste is scanning the rest for each number when I only need to know whether a specific partner has appeared. So I keep the values seen so far and check x minus k and x plus k.

It prints 3, 3, 3, 4. They agree on the first input, which is why someone who skips the edge case walks out believing they solved it. Three equal positions give three pairs, and the set version counts four, because when k is zero the two targets are the same value.

This one cost Aryan an evening. The fix is a different structure, counts instead of membership.

> A test that passes is evidence. A test that fails is a direction.
