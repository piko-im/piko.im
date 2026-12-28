title: Fractional and 0/1 knapsack
slug: fractional-and-01-knapsack
kind: reading
position: 16
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

The knapsack problem has two versions that sound identical and behave completely differently. In the fractional version you can take part of an item, and greedy is optimal: sort by value per unit of weight and take the best ratios first. In the 0/1 version you take an item or you do not, and greedy on the same ratio is not optimal.

Take items of weight 10 with value 60, weight 20 with value 100, and weight 30 with value 120, with a capacity of 50. The ratios are 6, 5 and 4 per unit, so greedy takes the first two for 160 and leaves 20 units that nothing fits into. The best answer is the second and third, for 220.

```python
items = [(10, 60), (20, 100), (30, 120)]

def greedy_knapsack(items, cap):
    order = sorted(items, key=lambda it: it[1] / it[0], reverse=True)
    value = 0
    weight = 0
    for w, v in order:
        if weight + w <= cap:
            weight += w
            value += v
    return value

def fractional_knapsack(items, cap):
    order = sorted(items, key=lambda it: it[1] / it[0], reverse=True)
    value = 0.0
    for w, v in order:
        take = min(w, cap)
        value += v * take / w
        cap -= take
        if cap == 0:
            break
    return value

def knapsack_dp(items, cap):
    best = [0] * (cap + 1)
    for w, v in items:
        for c in range(cap, w - 1, -1):
            best[c] = max(best[c], best[c - w] + v)
    return best[cap]

print(greedy_knapsack(items, 50), int(fractional_knapsack(items, 50)), knapsack_dp(items, 50))
print(greedy_knapsack(items, 40), int(fractional_knapsack(items, 40)), knapsack_dp(items, 40))
```

```text
160 240 220
160 200 180
```

One statement differs by a sentence about splitting items, and the technique changes from greedy to dynamic programming.

Your turn. Change the capacity to 40 and say what greedy returns, what the fractional version returns, and which item the difference comes from. Write all three before you run anything.
