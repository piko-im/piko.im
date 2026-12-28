title: When the state is a set
slug: when-the-state-is-a-set
kind: reading
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: bit-manipulation
unit_title: BIT MANIPULATION
unit_position: 24
unit_level: beginner

Three days in Margin's week and three topics to revise, with a cost for every pair: cost[day][topic] is what that topic costs you on that day. Every day takes one topic, every topic takes one day, and you want the cheapest week.

The choice at each step is which topic the next day takes. Is the answer a best? A cheapest total, so there is a table. What is a state? The day you are on is not enough, because the cost of topic j on day 2 depends on whether j was used on day 0. The state has to know which topics are gone, and a set of small integers is a mask. The bits set are the days served, so the mask alone says which day is next. Read it right to left, bit 0 is topic 0, and fill the table in mask order.

```python
def assign(cost):
    n = len(cost)
    full = (1 << n) - 1
    INF = float("inf")
    dp = [INF] * (1 << n)
    dp[0] = 0
    for mask in range(1 << n):
        i = bin(mask).count("1")
        if i == n:
            continue
        for j in range(n):
            if not mask >> j & 1:
                nxt = mask | (1 << j)
                if dp[mask] + cost[i][j] < dp[nxt]:
                    dp[nxt] = dp[mask] + cost[i][j]
    return dp[full]

print(assign([[4, 1, 3], [2, 0, 5], [3, 2, 2]]))
```

What it prints:

```text
5
```

> The mask is the state and the popcount is how far along you are. Once you see that, the table is a list indexed by a set.

Your turn. For three days and three topics, how many masks does the table have, and which mask holds the answer? Eight, from 000 to 111, and 111, where every topic is taken.
