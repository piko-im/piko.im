title: Why num < n stops one short
slug: why-num-less-than-n-stops-one-short
kind: quiz
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

Here is the week loop that stops one short, with N = 5:

```python
n = 5
num = 1
while num < n:
    print(num)
    num += 1
```

It prints 1, 2, 3, 4. The body runs four times, because the fifth question asks whether 5 is less than 5, and the answer is no. A loop written with num < N never reaches N. A loop written with num <= N does.

The count that goes wrong here is passes against expected lines. You look at four numbers, remember the problem asked for numbers up to N, and decide it worked. It did not. It stopped one short, and a program that prints four lines of five fails the test case.

The same boundary shows at the other end. With N = 0 the correct loop prints nothing, because the first question asks whether 1 is less than or equal to 0.

Three questions follow, and the program above answers all three.

```quiz
? With n = 5 and the condition num < n, how many times does the body of the loop run?
+ 4
- 5
- 6
- 0
! The body runs for num = 1, 2, 3 and 4, and the question fails at num = 5, so four passes.
? Which condition makes the loop print N as its last line?
- num < n
+ num <= n
- num > n
- num != n
! The loop has to run one more pass when num equals N, so the question has to stay true at N, and only <= does that.
? With N = 0 and the condition num <= n, what does the loop print?
- A single line, 0
- A single line, 1
+ Nothing at all
- It stops with an error
! The first question asks whether 1 is less than or equal to 0, which is false, so the body never runs and nothing prints.
```
