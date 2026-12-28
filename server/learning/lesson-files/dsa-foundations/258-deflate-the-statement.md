title: Deflate the statement until the jargon is gone
slug: deflate-the-statement
kind: reading
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: working-through-a-problem-out-loud
unit_title: WORKING THROUGH A PROBLEM OUT LOUD
unit_position: 21
unit_level: beginner

Some statements are written to be precise rather than understood, and precision on the page is not clarity in your head.

Given an integer array nums and an integer k, return the k-th largest element. It is the k-th largest in sorted order, not the k-th distinct element. Can you do it without sorting?

Repeating that sentence is not owning it. The test is whether you can say it with the technical words taken out.

So: a pile of numbers, the one that would sit in position k if the pile were lined up biggest to smallest, repeats taking their own positions, and no lining up.

Three clauses carry the weight. Position k counts from the biggest, so an off-by-one hides until k is one. Repeats take their own positions, so 3, 3, 3 with k equal to 2 answers 3. And no sorting means no sorted copy, which the statement offers as a question and is easy to read past.

> A deflated statement you cannot test is a paraphrase, not an understanding.
