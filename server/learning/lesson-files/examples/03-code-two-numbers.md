title: Code it: sum two numbers
slug: code-it-sum-two-numbers
kind: code
position: 3
track: example-course
unit: example-unit
problem: example-sum-two-numbers

The warm-up problem for this unit: read two integers and print their sum. It
exists to show you the judge, not to test you.

```problem
slug: example-sum-two-numbers
title: Sum two numbers
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Read two integers, `a` and `b`, from standard input and print their sum.

The two numbers arrive on one line, separated by a space.
```

```solution python
a, b = map(int, input().split())
print(a + b)
```

```test sample
2 3
--- expected
5
```

```test hidden
-4 10
--- expected
6
```

```hint
`input()` gives you one line as text. `split()` turns it into two pieces, and
`int()` turns each piece into a number.
```
