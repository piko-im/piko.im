title: Every decision needs two tests
slug: every-decision-needs-two-tests
kind: reading
position: 12
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

A decision has two exits, and a test that walks only one of them leaves the other untested. Margin has a rule with two conditions in it: a session is overdue when its due date has passed and it is not done.

Here is the version written first, with a session due yesterday that is already done.

```python
due_passed = True
done = True
if due_passed or done:
    print("overdue")
else:
    print("on track")
```

It prints overdue, for a session that is finished. One true condition is enough for or, and a finished session is not overdue.

Swap or for and and the same session prints on track, because both conditions have to hold. A session that is late and not done prints overdue in both versions, which is why the finished one is the test that matters.

The habit: every decision gets two tests, one for each exit. Write the input that takes the else branch, even when that branch looks impossible. An if with one test is half a test.

Before the next lesson, take the rule from this lesson and write two sessions of your own week that take different exits: one that is late and unfinished, and one that is late and already done. Then write the two conditions with and, and again with or, and check all four combinations on paper. Four rows, two columns, and the row where the two versions disagree is the one the test has to cover.
