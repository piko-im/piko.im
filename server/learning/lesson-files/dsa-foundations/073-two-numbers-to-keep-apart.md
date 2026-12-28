title: Two numbers to keep apart
slug: two-numbers-to-keep-apart
kind: reading
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: recursion
unit_title: RECURSION
unit_position: 5
unit_level: beginner

The first thing I ask about a recursive function is not how fast it is. It is which of two numbers is large.

Calls is how many frames you push in total, and it decides the time. Depth is how many frames are alive at once, and it decides whether you crash.

A function that adds the two answers before it, which this chapter will call fib, makes 242,785 calls at 25 and its depth is 25. A function can make a billion calls with a depth of twenty and finish, slowly. It can also make twenty calls with a depth of a thousand and die, and the error will say nothing about the twenty.

Raising the limit fixes the second number and does nothing for the first, and rewriting as a loop fixes the first and does nothing for the second.

Take any recursive function you have written and give both numbers for an input of your choosing. Say which of the two you could raise safely, and why.
