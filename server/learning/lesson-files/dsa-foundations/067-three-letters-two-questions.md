title: Three letters, two questions
slug: three-letters-two-questions
kind: reading
position: 11
track: dsa-foundations
track_title: DSA Foundations
unit: cost-and-complexity
unit_title: COST AND COMPLEXITY
unit_position: 4
unit_level: beginner

One line each, and I want the case said out loud as well as the letter. Big O is a ceiling: the work will not grow faster. Omega is a floor: it cannot grow slower. Theta is both, which is what you mean by n log n.

Then the mistake almost everyone makes: you write O(n squared) for a linear function and call it safe, because a ceiling can only be too high. Or you decide that big O means worst case and omega means best case.

Best, worst and average say which input you mean. O, omega and theta say how a bound sits against a function, and any of the three letters can describe any of the three cases.

Linear search makes it concrete: scan a list of n items for a value. Best case it is first, one comparison. Worst case it is last or missing, n comparisons. Shape decides even the worst case: a balanced tree answers in log n, and the same tree built from sorted inserts is a chain, where it is n.

Write the best, worst and average case for a search over ten items, and say which of the three you would quote to a friend.
