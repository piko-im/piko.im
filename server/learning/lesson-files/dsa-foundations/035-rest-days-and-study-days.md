title: Rest days and study days
slug: rest-days-and-study-days
kind: code
position: 11
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

Margin's streak row alternates. An even day number is a rest day, an odd day number is a study day. The program reads one day number and prints rest or study.

```python
print(7 % 2)
print(-3 % 2)
print(0 % 2)
```

It prints 1, 1, 0. The remainder is what is left after dividing by 2, and it is 0 exactly when 2 divides the number with nothing over. Zero is even, because two divides zero.

The negative line is worth a second look. In Python, -3 % 2 is 1 and not -1, because the result of a remainder takes the sign of the divisor. That is one of the few places Python differs from C, and it means the same test works for negative day numbers with no special case.

The mistake to avoid: giving zero its own branch, or assuming it is odd. 0 % 2 is 0, so zero takes the even path, and that answer is right.

```problem
slug: rest-days-and-study-days
title: Rest days and study days
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin marks every even day number as a rest day and every odd day number as a study day. The program reads one integer, the day number. The value is between -1000000 and 1000000.

Print study when the number is odd, and rest when it is even. Print one word on one line.

Example

Input:

7

Output:

study
```

```solution python
n = int(input())
if n % 2 == 0:
    print("rest")
else:
    print("study")
```

```test sample
7
--- expected
study
```

```test sample
8
--- expected
rest
```

```test sample
0
--- expected
rest
```

```test hidden
-3
--- expected
study
```

```test hidden
1
--- expected
study
```

```test hidden
2
--- expected
rest
```

```test hidden
1000000
--- expected
rest
```

```test hidden
-999999
--- expected
study
```

```hint
The remainder after dividing by 2 is 0 or 1, and that is the whole test.
```

```hint
Write the even case first, because zero belongs to it.
```

```hint
Test with -3 and with 0 before you submit. The sign of the remainder is the part people get wrong.
```
