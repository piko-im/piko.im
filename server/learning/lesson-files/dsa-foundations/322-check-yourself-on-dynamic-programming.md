title: Check yourself on dynamic programming
slug: check-yourself-on-dynamic-programming
kind: quiz
position: 15
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

Six questions, all answerable from what this chapter ran. The numbers are the ones the programs printed: naive Fibonacci of 20 makes 21,891 calls; a three by three grid of zeros takes 19 calls with zero as the marker and 13 with None; the loop version of the grid prints 15 when it runs backwards; the houses 2, 7, 9, 3, 1 answer 12 from two numbers; the coins 1, 3 and 4 make 6 in three coins greedily and two correctly; and walking 2, 5, 1, 2, 3 counting rises gives 4 where the answer is 3.

```quiz
? The naive Fibonacci of 20 makes 21,891 calls. The memoised version makes about twenty. What is the difference?
- The memoised version is written in a faster language.
+ Every state is computed once, so the calls are the states instead of every path to them.
- The memoised version has a better base case.
- The naive version prints its answers.
! The call count falls to the number of distinct states, which is what the memory buys.
? A three by three grid of zeros takes 19 calls with zero as the empty marker and 13 with None. Why?
- Zero is slower to compare than None.
- The grid needs a bigger table.
- None turns the cache off.
+ The cache cannot tell a stored zero from a cell that was never written.
! The marker has to be a value no real answer can take, or a hit and a miss look identical.
? A cell needs the cell below it and the cell to its right. Which order fills the table?
+ Bottom right to top left.
- Top left to bottom right.
- Any order, the loops do not matter.
- Column by column from the top.
! Every cell has to be filled after the cells it reads. The wrong order still runs and still prints a number.
? In the row of houses 2, 7, 9, 3, 1 you may not take two next to each other. What does the state have to carry?
- The house number only.
- The best total so far only.
+ The best total if the last house was taken, and the best if it was not.
- Every subset tried so far.
! Whether this house may be taken depends on the last decision, so the state carries that decision.
? Coins 1, 3 and 4, amount 6. Greedy takes 4, 1, 1 and reports three coins. What is the real answer?
- Three coins, greedy is right.
+ Two coins, 3 and 3.
- One coin, 6.
- Impossible.
! Greedy is confident and wrong here, which is why the table looks at every coin for every amount.
? Counting rises as you walk 2, 5, 1, 2, 3 gives 4. The longest increasing subsequence is 3. What went wrong?
- The list was too short.
- The answer should be 4.
- Nothing, both definitions are valid.
+ The walk counted a streak that goes backwards, and a subsequence may skip but may not reverse.
! The state has to be the best length ending exactly at each position, not how far the walk has got.
```
