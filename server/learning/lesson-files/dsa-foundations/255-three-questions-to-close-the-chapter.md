title: Three questions to close the chapter
slug: three-questions-to-close-the-chapter
kind: quiz
position: 11
track: dsa-foundations
track_title: DSA Foundations
unit: union-find
unit_title: UNION-FIND
unit_position: 20
unit_level: beginner

Three facts first. This structure cannot undo a merge, so a problem that removes edges is handled by reading the operations backwards and adding them back. Counting groups as the number of names that appear in a pair is wrong, because a name that appears in none is still a group of its own. And the speed comes from moving the cost of a merge off the whole array and onto a walk of a few pointers.

Read each explanation, because the wrong options are the mistakes with names.

```quiz
? A problem gives you a graph, a sequence of edge removals, and a question about connectivity after each removal. What do you do with this structure?
- Reset the slot of one end of the removed edge and continue forwards.
+ Read the operations backwards, starting from the graph with every removal applied and adding the edges back.
- Keep a full copy of the array after every merge.
- Store the graph as a matrix instead and re-run a traversal each time.
! Adding an edge is a union, so running time backwards turns every removal into a merge. The answers come out in reverse order and get reversed at the end. Resetting a slot leaves the array contradicting its own counter, copies cost more than the work they save, and a traversal per removal is the quadratic answer this structure exists to avoid.
? A plan has ten entries and four pairs. Why is the number of names that appear in a pair not the number of groups?
- Because a pair can appear twice in the input.
- Because the answer is always one less than that count.
+ Because an entry that appears in no pair is still a group of its own.
- Because the root of a group is an arbitrary number.
! The names in no pair are the ones nobody mentioned, and each is a group of size one. Repeated pairs change nothing, and there is no fixed offset, so one less is only right by accident on some inputs. The arbitrariness of the root is true and irrelevant to counting.
? On twenty thousand random pairs over twenty thousand entries, the tree with both fixes used 20,623 parent steps and the label-in-every-slot version used 334,360,000 reads. Where does that difference come from?
- Faster hardware on one run.
- A smaller input for the tree.
- Fewer pairs reaching the tree.
+ Moving the cost of a merge off the whole array and onto a walk of a few pointers.
! The label version rewrites every slot in a group on each merge, so the work is the array size times the number of pairs. The tree walks a couple of pointers per merge and never touches the rest. The input and the pairs are identical in both runs, which is what makes the comparison worth quoting.
```
