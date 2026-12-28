title: The sentence that decides it
slug: the-sentence-that-decides-it
kind: reading
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: recursion
unit_title: RECURSION
unit_position: 5
unit_level: beginner

Before any code, I want you to be able to say one sentence: a recursive function calls itself on a smaller version of its own input, and smaller means closer to the case it can answer without calling.

Everything else in this chapter follows from that sentence. The frames, the stack, the cost, the failures. If you cannot say which direction is smaller, you do not have a recursion yet. You have a loop with a function call in it.

The trap is worth naming here. You will write a recursive function, it will crash, and you will spend an hour staring at the base case. The base case will be correct. The bug will be a line where you forgot to return, and the error will name a type instead of the line. We produce that failure on purpose in a few lessons, so you recognise it when it happens to you.

Write that sentence for the function you are about to write, in your own words, before you type any code. If you cannot write it, you are not ready to write the function.
