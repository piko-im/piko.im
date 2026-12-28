title: Predict the next row
slug: predict-the-next-row
kind: reading
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: cost-and-complexity
unit_title: COST AND COMPLEXITY
unit_position: 4
unit_level: beginner

You do not have to trust a complexity claim. Run the code at doubling sizes, print the counts, and divide each row by the one before it. When the ratio settles on a constant, that constant is two raised to the exponent.

```python
def three_loops(n):
    c = 0
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                c += 1
    return c

for n in (50, 100, 200, 400, 800):
    print(n, three_loops(n))
```

```text
50 19600
100 161700
200 1313400
400 10586800
800 85013600
```

The counts do not need a stopwatch. Twice the input gave 8.25 times the count, then 8.1, then 8.1, then 8.0, so the ratio sits on 8 and the exponent is 3, because two cubed is eight.

I predicted the next row before measuring: 800 gave 85,013,600, so 1,600 should give about eight times that, and it gave 681,387,200 in 15.3 seconds.

The failure this guards against is reading one timing as a fact about an algorithm. One number tells you nothing, and the same code on my laptop and yours differs by a constant factor. The ratio is the part that survives a change of machine.

Pick a loop you have written, run it at four doubling sizes, and write down the ratio you get.
