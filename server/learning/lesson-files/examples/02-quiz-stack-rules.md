title: Check yourself: stack rules
slug: check-yourself-stack-rules
kind: quiz
position: 2
track: example-course
unit: example-unit

Three questions on the rules from the reading. Nothing here is a trick - if one
of them catches you, re-read the section it names and come back.

```quiz
? You push 1, then 2, then 3. What does the first pop return?
+ 3
- 1
- 2
! The last item pushed is the first one popped, so 3 comes off first.

? Which of these is a stack doing its job?
+ The undo history in a text editor
- A queue at a ticket counter
! Undo takes back the most recent change, which is the top of the stack.
- The list of songs queued up next
```

```quiz
? Searching for a value in a stack is O(n). Why?
- Because stacks store their items in a linked list
+ Because you may have to pop or walk past every item to reach the one you want
- Because push and pop are O(1)
! A stack gives you the top and nothing else, so a search has to walk down.
```
