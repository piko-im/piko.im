title: When bits are the right tool
slug: when-bits-are-the-right-tool
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: bit-manipulation
unit_title: BIT MANIPULATION
unit_position: 24
unit_level: beginner

I'm Aryan. Most of the time you should not touch bits. Use a set, a list, a dict, and let Python do the work. I keep these tricks for the small set of problems where they are the cleanest answer available.

Bit tricks are a competitive programming habit and a systems programming necessity, and in ordinary Python they are slower and harder to read than the alternative. What you need is the ability to read them, the three that solve real problems, and enough about how integers are stored to know why one of them hangs.

> The three tricks in this chapter each have a picture you can draw on paper, and the picture is why you will not need to look them up again.

The trap is specific to Python. Integers have no fixed width, so nothing wraps at 32 or 64 bits, and a negative number behaves as if it had infinitely many leading ones. Code copied from C that shifts a number until it reaches zero never terminates on a negative input. You will watch it fail, with a guard I put on it so it raises instead of freezing your terminal.

Your turn. Say why the C loop stops and the Python one does not, in one sentence, before you read on. If you cannot yet, keep the question open: the next lesson answers it.
