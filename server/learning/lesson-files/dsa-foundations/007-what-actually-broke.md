title: What actually broke
slug: what-actually-broke
kind: quiz
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: what-an-algorithm-is
unit_title: WHAT AN ALGORITHM IS
unit_position: 0
unit_level: beginner

When the output is not what you predicted, do not fix the code yet. Write down the smallest input where your prediction and the machine disagree, because that one fits in your head. For the largest-number loop that input is [-5, -2, -9]: three numbers, one wrong answer, one line of cause.

Then ask which of three things moved.

The starting value. A best that starts at 0 invents an answer as soon as every number in the list is negative, and the invented number was never in the list.

The boundary. A range that stops one element early or late shows up on an empty list or a list of one, where counting is easy to get wrong.

The update rule. A comparison that uses >= where > belongs flips which of two equal values wins, and that is how two functions one character apart report 1 and 3 for the same list.

Name the suspect before you change a line. Then change one thing and run it again.

```quiz
? A function prints 0 for the list [-5, -2, -9], and 0 is not in that list. Which part of the loop is wrong?
+ the value the best starts at
- where the loop stops
- the print statement
- the order of the numbers in the list
! The best starts at 0, which is bigger than every number in the list, so no comparison ever wins and 0 is handed back as the answer.
? Two functions differ only in > against >=, and they report position 1 and position 3 for [3, 9, 4, 9, 1]. Which suspect is that?
- the starting value
- the boundary
+ the update rule
- the type of the input
! The comparison decides whether a value equal to the best replaces it, so the same loop reports the first or the last position.
? A loop makes one comparison too few on a list of one number. Which suspect is that?
- the starting value
+ the boundary
- the update rule
- the size of the numbers
! The loop stops before the last element, so a one-element list gets no comparison at all.
```
