title: Check yourself on greedy
slug: check-yourself-on-greedy
kind: quiz
position: 19
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

Five facts carry this chapter. The meeting rule sorts by end time, because the meeting that ends earliest leaves the most room. Whether touching meetings overlap is a contract decision, and this chapter says they do not, so the comparison is start at or after the last end. Shortest-first ties on the eleven meetings and loses on (1, 4), (3, 5), (4, 7), where it gets one against two. On coins 1, 5 and 6 at amount 10, greedy takes 6 and then four ones, five coins, and the best is two. When you can neither prove a rule nor break it, treat it as dynamic programming.

```quiz
? The meeting room rule sorts the meetings. Which order does it need, and why?
- By start time, because the earliest meeting is the one you can always take.
+ By end time, because the meeting that ends earliest leaves the most room for the rest.
- By length, because the shortest meeting is the cheapest to accept.
- Any order, because the rule accepts every meeting that fits.
! A rule that measures the item, its start or its length, can split the day badly. The end time measures what the choice leaves behind.
? Coins are 1, 5 and 6, and the amount is 10. What does greedy give, and what is the best answer?
- Greedy gives two coins and the best is two.
- Greedy gives three coins and the best is three.
- Greedy gives five coins and the best is five.
+ Greedy gives five coins and the best is two.
! Greedy takes 6 and then four ones. The best is 5 plus 5, which is two coins, and the largest coin is not in it.
? The code uses start at or after the last end. The problem then says meetings that touch do overlap. What changes?
+ The comparison becomes a strict greater than, and the same list fits one fewer meeting.
- Nothing changes, because touching meetings never affect the count.
- The sort key changes from end time to start time.
- The rule needs a second pass over the list.
! One character decides whether a meeting that starts exactly when another ends can be held, and the contract decides which problem you are solving.
? On (1, 4), (3, 5), (4, 7), what does shortest-first get, and what is the best?
- Two and two.
- One and one.
+ One and two.
- Two and one.
! Shortest-first takes (3, 5) and then nothing else fits, while (1, 4) followed by (4, 7) holds two.
? You can neither prove the rule nor find a counterexample with a few items. What do you do?
- Ship the greedy version, because the tests pass.
+ Treat it as dynamic programming.
- Sort by end time and hope.
- Add a hint and move on.
! A correct slow answer beats a fast wrong one, and the fast one will not announce itself.
```
