title: Compare against the room, not the meeting
slug: compare-against-the-room
kind: reading
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

The trace is where the rule shows what it is really doing. Eleven meetings, sorted by end time, and one variable holding the moment the room is free.

| Step | Meeting | Room free from | Taken | Count |
|---|---|---|---|---|
| 1 | (1, 4) | none | yes | 1 |
| 2 | (3, 5) | 4 | no | 1 |
| 4 | (5, 7) | 4 | yes | 2 |
| 8 | (8, 11) | 7 | yes | 3 |
| 11 | (12, 16) | 11 | yes | 4 |

Read the last row. (12, 16) is taken because the room is free from 11, not because the meeting above it in the list was taken.

That is the whole implementation. A version that compares each meeting with the one before it in the list prints 2 on this input, not 4: it refuses (8, 11) because the meeting above it ends at 9, and it refuses (12, 16) because the meeting above that ends at 14.

Your turn. Write the broken version that compares with the previous meeting, run both on the eleven meetings above, and write down the two counts. Then find one more input where the two versions disagree.
