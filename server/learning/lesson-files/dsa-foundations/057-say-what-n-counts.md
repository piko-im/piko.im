title: Say what n counts
slug: say-what-n-counts
kind: quiz
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: cost-and-complexity
unit_title: COST AND COMPLEXITY
unit_position: 4
unit_level: beginner

Every bound in this chapter has a letter in it, and the letter means nothing until you say what it counts. That is a definition, not arithmetic. Get it wrong and the count is wrong however well you count.

A list of numbers: n is the items. A list of student records, each a name and a score: still the records, because two fields per record is a constant and constants do not get a letter. A ten by ten grid and a one by hundred grid both hold a hundred cells, so a loop over either costs a hundred steps and n is the cells, not the rows. A graph: n is the vertices plus the edges, because you touch every one of each.

When two collections can differ in size, one letter lies to you. Two loops over a and b cost n times m.

```quiz
? A function takes a list of 500 records, where each record holds a name and a score, and loops over it once. What is n?
- 1000, the number of values in the list
+ 500, the number of records
- 250, half the records
- It cannot be known without timing the loop
! Two fields per record is a constant, and constants do not get a letter, so n counts the records.
? A function visits every cell of a grid. One grid is 10 by 10 and the other is 1 by 100. Which one costs more steps?
- The 10 by 10 grid
- The 1 by 100 grid
+ They cost the same
- The answer depends on the language
! Both hold 100 cells and the work follows the cells, so the shape of the grid does not change the count.
? A function loops over every vertex and every edge of a graph. What is n?
+ Vertices plus edges
- The number of vertices
- The number of edges
- Vertices times edges
! The loop touches each vertex once and each edge once, so the size of the input is the two added, not multiplied.
```
