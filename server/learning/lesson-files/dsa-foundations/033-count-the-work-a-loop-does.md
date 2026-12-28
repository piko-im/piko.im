title: Count the work a loop does
slug: count-the-work-a-loop-does
kind: reading
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

A loop costs what it asks and what it prints. The week loop from the last lesson asks its question once per pass, plus once more at the end, and prints once per pass. For N sessions that is N + 1 questions and N prints.

At 12 sessions the week view asks 13 questions and prints 12 lines. At 120 sessions it asks 121 and prints 120. Both grow with N, and nothing else in the program grows at all.

That is how we work out the cost of anything in this book: count the steps the input size multiplies, and ignore the fixed ones. Reading N happens once. Starting the counter happens once. Those disappear from the count at any size worth worrying about.

Chapter 5 gives this a notation. The habit starts here, before you run a loop: say how many times it asks and how many times it prints.

Work one out on paper before the next lesson. The week loop asks N + 1 questions and prints N lines. Now take the even-number loop from the worked example earlier in this chapter, with N = 8, and write its two counts down before you run anything. Then run it and check. When the two match, do the same with N = 9. The odd input is where a count written from the pattern instead of from the loop shows itself.
