title: Six shapes, and no maybe
slug: six-shapes-and-no-maybe
kind: reading
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

A flowchart is six shapes, and each one exists because a program does that thing.

I'm Aryan, and I draw these on a whiteboard before I write anything. A rounded block is the start and the end. A slanted block is input or output. A square is a process, like adding two numbers. A diamond asks a question and has exactly two exits, yes and no. Arrows join the blocks and show which way the flow runs. A circle is a connector, for a flow too long for one page.

The first time you draw a diamond you will want three exits: yes, no and maybe. There is no maybe. If you need one, you have two questions stacked, and each one gets its own diamond.

Here is the smallest useful program, drawn before any code exists. It reads two numbers and prints their sum.

```text
( START )
    |
    v
[ read a, b ]
    |
    v
[ sum = a + b ]
    |
    v
[ print sum ]
    |
    v
(  END  )
```

Read it from the top and you have the program. Nothing in the drawing is Python, which is the point. It survives a change of language and it survives you forgetting the syntax.

Draw this one on paper before you read on, and draw it from the problem rather than from the picture above. Read the sentence again and build the six blocks yourself: start, read, add, print, end, with the arrows in order. Then draw the loop version from the next lesson, which adds one arrow pointing back up. Two drawings, ten minutes, and you will not need the picture again.
