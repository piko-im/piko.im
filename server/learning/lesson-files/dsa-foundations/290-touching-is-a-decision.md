title: Touching is a decision
slug: touching-is-a-decision
kind: reading
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

Whether touching ranges overlap is a decision, not a fact. The merge above says they do, and its comparison is start less than or equal to the previous end. If your problem says they do not, the comparison becomes a strict less than, and the second example prints two ranges instead of one.

The cost is n log n for the sort and n for the pass, with space for the output. Worth memorising the shape, because it turns up in calendars, in rendering, and in any code that combines ranges from two sources.

> Sorting by start is right here and wrong for the meeting room. The rule follows the question, not the chapter.

The test is the same one from the start of the chapter: what does the choice leave behind? Sorting by start leaves the earliest possible first range, which is what merging needs. Sorting by end leaves the earliest finish, which is what counting needs. Same data, two questions, two keys.

Your turn. Change the comparison in the merge to a strict less than and run both versions on [[1, 4], [4, 5]]. Write the two outputs, then say which one your own calendar app uses and why you think so.
