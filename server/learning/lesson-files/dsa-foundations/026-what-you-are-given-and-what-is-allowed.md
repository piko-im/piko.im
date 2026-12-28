title: What you are given, and what is allowed
slug: what-you-are-given-and-what-is-allowed
kind: quiz
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

A problem gives you an example and a range, and the example is never the whole range. The divisors problem says print every number from 1 to N that divides N, and its example is N = 6, which prints 1, 2, 3, 6. That example says nothing about N = 0 or N = -4, and those are the inputs hidden tests are made of.

Read the input line the way you read a contract. One integer means any integer the statement allows, zero and negatives included, unless a line rules them out. A positive integer rules out zero. Nothing rules out 1, and 1 divides every number.

Here is the loop that prints 1 to N, with N = 5:

```python
n = 5
num = 1
while num <= n:
    print(num)
    num += 1
```

It prints 1, 2, 3, 4, 5. Change n to 0 and the first question asks whether 1 is less than or equal to 0, the answer is no, and the body never runs, so nothing prints.

```quiz
? With n = 0, what does the program in the body print?
+ Nothing at all
- A single line, 0
- A single line, 1
- It stops with an IndexError
! The loop asks whether 1 is less than or equal to 0 before it prints anything, the answer is no, and the body never runs.
? The statement for the divisors problem says the input is one integer N. Which inputs must your program handle?
- Only the values shown in the example
- Only positive values
+ Zero and negative values as well as positive ones
- Only values from 1 to 100
! One integer with no other condition includes zero and the negatives, and a program that only works for positive N fails the moment a test uses 0.
? For N = 1, what does the divisors problem print?
- 0
- Nothing
- 1 and 0
+ 1
! The numbers to check run from 1 to N, and 1 divides every number, so the only line printed is 1.
```
