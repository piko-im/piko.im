title: The bill
slug: the-bill
kind: reading
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: recursion
unit_title: RECURSION
unit_position: 5
unit_level: beginner

Draw fib of 6 on paper. It asks for 5 and 4, the 5 asks for 4 and 3, the 4 asks for 3 and 2, and once the tree is written out, 4 appears twice and 3 appears three times. You are paying for answers you already bought.

Before you read on, guess how many times fib of 25 calls itself. Most guesses land in the thousands.

```python
calls = 0

def fib(n):
    global calls
    calls += 1
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

for n in (10, 15, 20, 25, 30):
    calls = 0
    value = fib(n)
    print(n, value, calls)
```

```text
10 55 177
15 610 1973
20 6765 21891
25 75025 242785
30 832040 2692537
```

Every step of five multiplies the calls by about eleven, so every step of one multiplies them by about 1.6. That number is the golden ratio, and the cost grows like 1.618 to the n: exponential, with a base a little under 2.

At 50 the call count is 40,730,022,147, which at ten million calls a second is a bit over an hour, for a number a loop computes with fifty additions.

Count the calls for fib of 26 without running it, then run it and compare. If you land within ten percent, you can read a cost off a table.
