title: Why append is cheap and insert is not
slug: why-append-is-cheap-and-insert-is-not
kind: reading
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: arrays-and-strings
unit_title: ARRAYS AND STRINGS
unit_position: 6
unit_level: beginner

I am Aryan, and this is the lesson where the stopwatch earns its place. Two functions below print the same list, and one of them is hundreds of times slower, which is why we time code instead of trusting an eye.
Do the doubling argument on paper. A block holds one item. When it fills, double it and copy everything across. To reach n items you copy 1, then 2, then 4, up to n over 2, and the total is under n. So n appends cost about 2n work, which is constant per append on average.
Now change one line so it inserts at the front and watch the answer stay the same.
```python
def build_bad(n):
    a = []
    for i in range(n):
        a.insert(0, i)
    return a
 
def build_good(n):
    a = []
    for i in range(n):
        a.append(i)
    a.reverse()
    return a
 
print(build_bad(5))    # [4, 3, 2, 1, 0]
print(build_good(5))   # [4, 3, 2, 1, 0]
```
> For pushing and popping at both ends, collections.deque keeps room at both ends, so the front costs what the back costs.
Same output, different cost. I ran both on my laptop, CPython 3.10 on Linux, x86-64: build_bad took 0.0108 s at 10,000, 0.0424 s at 20,000 and 0.1672 s at 40,000, so each doubling of n multiplies the time by about four. build_good took 0.00023 s, 0.00045 s and 0.00092 s.
Time both functions on your own machine at 10,000, 20,000 and 40,000, then divide each time by the one before it and write down the two ratios. The good one should be close to two. If the bad one is not close to four, run it again before you believe it, because a busy machine makes one run look like an outlier.
