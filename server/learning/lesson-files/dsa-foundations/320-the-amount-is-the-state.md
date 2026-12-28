title: The amount is the state
slug: the-amount-is-the-state
kind: reading
position: 13
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

So the state is the amount, and the answer for an amount looks at every coin.

```python
def coin_change(coins, amount):
    INF = float("inf")
    dp = [INF] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and dp[a - c] + 1 < dp[a]:
                dp[a] = dp[a - c] + 1
    return -1 if dp[amount] == INF else dp[amount]
print(coin_change([1, 3, 4], 6), coin_change([1, 3, 4], 11), coin_change([5], 11))  # 2 3 -1
```

Two coins for six, three for eleven, and minus one for eleven when the only coin is a five. Zero coins for zero is the base case the whole table stands on, and infinity is the marker for an amount nothing reaches.

Put minus one in place of infinity and the unreachable amounts turn into answers: four cannot be made from threes, and the function reports zero coins, which is the best possible answer to a question that has no answer. That is the marker problem from earlier in the chapter, in a different costume.

> The amount is the state because every coin choice leaves a smaller amount. Nothing else about the coins needs remembering.

Your turn. Add the coin 7 and print the whole table for an amount of 20. Check three entries by hand. Then change the base case from zero coins to one coin and see which answers move, because that is the mistake that hides longest.
