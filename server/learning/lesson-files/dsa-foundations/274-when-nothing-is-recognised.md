title: When nothing is recognised at all
slug: when-nothing-is-recognised
kind: reading
position: 18
track: dsa-foundations
track_title: DSA Foundations
unit: working-through-a-problem-out-loud
unit_title: WORKING THROUGH A PROBLEM OUT LOUD
unit_position: 21
unit_level: beginner

Solving a problem you have not seen feels like groping in the dark, and that is normal for the first ten minutes. The groping has a shape: go deep on one idea, drop it the moment it breaks a rule, back up to the last point that worked, and try the next branch.

Here is the list I work down. Is this a disguised version of something I know? Can I simplify the input, by sorting it, deduping it, mapping it to numbers? What are the obvious approaches and how do they fail? Does it break into subproblems, and how hard is the combine step? Can a better structure remove the repeated work? And if nothing works, what did the failure tell me?

Most attempts fail, and the failure tells you which part is hard. On the pairs problem, attempt one was every pair, correct and too slow. Attempt two was a set of values seen so far, which died when k was zero. Attempt three was counts, and that is the answer.
