title: Two functions, one answer, one second apart
slug: two-functions-one-answer
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: cost-and-complexity
unit_title: COST AND COMPLEXITY
unit_position: 4
unit_level: beginner

I'm Aryan. Two functions do the same job and return the same answers, and Pranjal wrote the slow one. I ran both on the same laptop at eight thousand items: 1.408 seconds for his, 0.0006 for the other, and the second number is the whole argument. Printed on one screen, the two pieces of code look the same, and yours passed every test you gave it, because it is correct.

The gap is what this chapter is about, and the number to keep is not the seconds. A faster laptop changes the seconds. What does not change is the shape, which is how the work grows when the input grows.

The trap is that the notation lets you write something true and useless. Put O(n squared) above a linear function and nobody marks it wrong. You walk away believing you did analysis. You did arithmetic. The test to apply to every bound you write: what decision would it change? If the answer is none, you are not finished.

Before you read on, write down your guess about what makes the difference. Keep it, because by the end of the chapter you will be able to answer it.
