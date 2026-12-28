title: The coins that break it
slug: the-coins-that-break-it
kind: reading
position: 13
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

Coin change is where greedy looks most obviously right and is not. You have coins of 1, 3 and 4 units, and you want to make 6 with as few coins as possible.

```python
def greedy_coins(coins, amount):
    coins = sorted(coins, reverse=True)
    used = []
    for c in coins:
        while amount >= c:
            amount -= c
            used.append(c)
    return used if amount == 0 else None

print(greedy_coins([1, 3, 4], 6))
print(len(greedy_coins([1, 3, 4], 6)))
```

```text
[4, 1, 1]
3
```

Three coins, and the best you can do is two, because 3 plus 3 is 6. Greedy took the largest coin that fits, which is 4, and then had to make up the difference with ones.

The same rule works perfectly for the coins most countries use, where taking the largest first is optimal. It works for 1, 5, 10 and 25, it fails for 1, 3 and 4, and you cannot tell which case you are in by looking at the numbers. That is why coin change with arbitrary denominations is a dynamic programming problem, and why the greedy version appears on purpose in interviews.

> Greedy never works, hardly ever. Write the slow correct version first and look for the shortcut afterwards.

Your turn. Take a coin system you know, like 1, 5 and 8, and find an amount where greedy is wrong and one where it is right. Write both down before you run anything.
