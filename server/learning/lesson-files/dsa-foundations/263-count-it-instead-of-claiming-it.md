title: Count it instead of claiming it
slug: count-it-instead-of-claiming-it
kind: reading
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: working-through-a-problem-out-loud
unit_title: WORKING THROUGH A PROBLEM OUT LOUD
unit_position: 21
unit_level: beginner

The cost beat is where most people say a letter and hope. Linear, they say, because there is one loop. It is the right answer and it is not an argument, and a good interviewer pushes on it with a loop that is linear and a loop that is not.

Aryan stopped arguing and put a counter in both versions, then ran them on the same lists.

```python
import random

def best_brute_count(prices):
    best = 0
    compares = 0
    for i in range(len(prices)):
        for j in range(i + 1, len(prices)):
            compares += 1
            if prices[j] - prices[i] > best:
                best = prices[j] - prices[i]
    return best, compares

def best_count(prices):
    if not prices:
        return 0, 0
    low = prices[0]
    best = 0
    compares = 0
    for p in prices:
        compares += 1
        if p < low:
            low = p
        compares += 1
        if p - low > best:
            best = p - low
    return best, compares

for n in (5, 100, 1000):
    prices = [random.randint(1, 1000) for _ in range(n)]
    print(n, best_brute_count(prices)[1], best_count(prices)[1])
```

It prints 5 10 10, then 100 4950 200, then 1000 499500 2000.

Look at the first line, because it is the one that teaches the beat. At five prices the two versions do the same work, ten comparisons each, and the fast one is not faster. That is what linear and quadratic mean: the notation describes how the count grows, not how it compares at every size. At a thousand prices the fast one is two hundred and fifty times cheaper.

> The sentence to say out loud is two numbers: 499,500 comparisons at a thousand prices, and 2,000 for the one pass.

Your turn. Run both counters at 10, 100, 1,000 and 10,000, and write the ratio between the columns for each size before you run anything. The ratios should multiply by about ten each time.
