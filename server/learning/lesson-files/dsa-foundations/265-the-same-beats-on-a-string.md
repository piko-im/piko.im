title: The same beats on a string
slug: the-same-beats-on-a-string
kind: reading
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: working-through-a-problem-out-loud
unit_title: WORKING THROUGH A PROBLEM OUT LOUD
unit_position: 21
unit_level: beginner

The risk is that the narration becomes a script for one shape, so here are the same beats on a string.

Given a string, return the length of the longest substring with no repeated character. A substring is a run of adjacent characters, so in abcabcbb the answer is 3, from abc.

> For every starting position I walk right and stop at the first character I already have, which is n starts times up to n steps, so quadratic. The waste is that consecutive starts repeat the work, so I keep one window that only moves right and a dictionary of where I last saw each character.

It prints 3, 1, 3, 0, 2, 3, one per string.

The condition last[ch] >= left is the whole subtlety: the left edge moves only when the repeat is inside the current window, because a repeat behind the window has been dealt with. Take it out and the version you get is right on five of those six strings and wrong on abba, the input nobody types by hand.
