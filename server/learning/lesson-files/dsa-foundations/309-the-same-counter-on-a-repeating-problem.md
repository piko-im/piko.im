title: The same counter on a problem that repeats
slug: the-same-counter-on-a-repeating-problem
kind: reading
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

Now a function with nothing but repeats, counted the same way. Before you run it, predict the count for n equal to 20. Most people say about a thousand.

```python
calls = 0
def fib(n):
    global calls
    calls += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)
fib(20)
print(calls)  # 21891
```

Twenty-one thousand calls to compute a number that needs twenty additions. The answer, 6765, is right and uninteresting. The count is the chapter, and its growth is the reason: five more in n multiplies the calls by about eleven.

The count has a closed form, so the numbers stop looking arbitrary. If T(n) is the number of calls, then T(0) and T(1) are 1, and T(n) is T(n-1) plus T(n-2) plus 1. The solution is twice fib(n+1) minus 1, so at n equal to 20 it is two times 10946 minus 1, which is 21891.

Your turn. Run the counter at 20, 25 and 30, writing your prediction for each before you run anything. Then compute the closed form by hand for 20 and check it against the machine. If your count comes back smaller than the printed one, your counter sits inside the base case and is not counting the leaves.
