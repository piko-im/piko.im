title: The state that looks right
slug: the-state-that-looks-right
kind: reading
position: 11
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

A wrong state is usually a state that is nearly right, and it passes the first test you try. Take the longest increasing subsequence of 2, 5, 1, 2, 3.

The tempting state is how many times the list goes up as you walk it. That count is 4 here. The real answer is 3, from 1, 2, 3. The walk counted the jump from 2 to 5 and then the run 1, 2, 3 as one streak, which they are not, because a subsequence may skip elements but may not go backwards. The state was how far you have got, and the answer needed to know where you are.

So the state is the length of the best increasing subsequence ending exactly at each position, and each position looks back at every position before it.

```python
arr = [2, 5, 1, 2, 3]
dp = [1] * len(arr)
for i in range(1, len(arr)):
    for j in range(i):
        if arr[j] < arr[i] and dp[j] + 1 > dp[i]:
            dp[i] = dp[j] + 1
print(dp, max(dp))  # [1, 2, 1, 2, 3] 3
```

The table is the honest cost of the state: one loop per position instead of one pass, and the answer is the largest entry rather than the last one.

Your turn. Run the counting version on 1, 2, 3, 4 and notice that it is right there, which is why it survives. Then find a list of five numbers where the counting version is right again, and one where it is wrong by two. Knowing when a wrong state agrees with the right one is how you stop trusting your own test.
