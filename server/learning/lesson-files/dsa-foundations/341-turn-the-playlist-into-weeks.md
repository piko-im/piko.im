title: Turn the playlist into weeks
slug: turn-the-playlist-into-weeks
kind: reading
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: how-to-work-through-a-course-without
unit_title: HOW TO WORK THROUGH A COURSE WITHOUT DROWNING
unit_position: 25
unit_level: beginner

My working number is 3.5 hours of work for every hour of video: one watching, two and a half doing. That is an estimate, and I will say so again where it is used. Recursion and graphs need more than a syntax video.

Take a course of 316 videos and 120 hours of lecture, at fifteen hours a week. Before you read the output, say the number out loud. Most people say eight, because eight is what you get if you divide the video hours by the hours you have.

```python
def weeks_to_finish(video_hours, hours_per_week, problem_ratio=2.5):
    return video_hours * (1 + problem_ratio) / hours_per_week

print(120 / 15)
print(weeks_to_finish(120, 15))
```

What it prints:

```text
8.0
28.0
```

Eight is wrong by a factor of three and a half, because it prices the watching and forgets the work. The missing term is practice, and leaving it out convinces a student they are behind when they are exactly on schedule. That is the most expensive lie in this business, because the student who thinks they are behind is the one who quits.

Your turn. Which term of that function is an estimate rather than a fact, and what happens to the answer when you correct it downwards because you are faster than you thought? The ratio is the estimate, and correcting it down makes the weeks fall.
