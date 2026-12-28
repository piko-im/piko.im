title: Turn the assumption into a test
slug: turn-the-assumption-into-a-test
kind: reading
position: 14
track: dsa-foundations
track_title: DSA Foundations
unit: working-through-a-problem-out-loud
unit_title: WORKING THROUGH A PROBLEM OUT LOUD
unit_position: 21
unit_level: beginner

A test is a question you put to the machine, and the answer does not have to be about the output. You can plant a deliberate failure that fires only if an assumption is false, then read the verdict. The machine answers the assumption, which is the thing you actually wanted to know.

In Python the planted failure is an assert with a message. I write these before I write the loop, because the loop is the part I am sure about.

```python
def largest_index(nums):
    assert len(nums) > 0, "empty list reached the function"
    best = nums[0]
    at = 0
    for i in range(1, len(nums)):
        if nums[i] > best:
            best = nums[i]
            at = i
    return at

print(largest_index([3, 9, 4]))
try:
    largest_index([])
except AssertionError as e:
    print("AssertionError:", e)
```

It prints 1, then AssertionError: empty list reached the function. The first call says the function works on a normal list. The second says the assumption failed, and it says which assumption, in words you chose.

That is the difference between this and staring at a wrong answer. A wrong output never says which assumption was wrong. A planted failure names it in one run. It is the same sentence as your contract at the restate beat, written where the machine can check it.

Your turn. Take a function you wrote this month, write its main assumption as a sentence, then turn that sentence into an assert with a message. Run it on the input that should violate the assumption, then on the inputs that matter. If the assert never fires, you have learned that the assumption holds where you looked, which is worth one line in whatever you write about the function.
