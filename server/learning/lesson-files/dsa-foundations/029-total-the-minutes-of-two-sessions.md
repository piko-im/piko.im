title: Total the minutes of two sessions
slug: total-the-minutes-of-two-sessions
kind: code
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

Margin keeps the minutes of every study session. A day with two sessions needs one number at the top: the total. The program reads two whole numbers, one on each of the first two lines, and prints one line, their sum. Nothing else goes on the screen. No prompt, no label, no blank line at the end.

Here is a smaller program with the same shape. It reads one number and prints twice that number.

```python
n = int(input())
print(n * 2)
```

Type 21 and it prints 42. input() hands you text, and int() turns that text into a number, which is the whole job of the second line.

The mistake to avoid: leaving out int(). Then 4 and 7 are two pieces of text, and text plus text joins them, so the program prints 47. If the total looks like the two sessions stuck together, that is what happened.

```problem
slug: total-the-minutes-of-two-sessions
title: Total the minutes of two sessions
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin stores the minutes of each study session. The program reads the minutes of two sessions, one on each of the first two lines. Each value is between 0 and 1000000.

Print one line: the total minutes. Print nothing else, no prompt and no label.

Example

Input:

4

7

Output:

11
```

```solution python
a = int(input())
b = int(input())
print(a + b)
```

```test sample
4
7
--- expected
11
```

```test sample
0
0
--- expected
0
```

```test sample
1000000
1000000
--- expected
2000000
```

```test hidden
1
0
--- expected
1
```

```test hidden
999999
1
--- expected
1000000
```

```test hidden
45
45
--- expected
90
```

```test hidden
1000000
999999
--- expected
1999999
```

```test hidden
0
1000000
--- expected
1000000
```

```hint
input() gives you text. What turns text into a number you can add?
```

```hint
Read both sessions before you print anything, so the two reads are two lines of code.
```

```hint
Add the two numbers inside print, or in a variable you make before it. Either way there is one print line.
```
