title: The longest run of growing topics
slug: the-longest-run-of-growing-topics
kind: code
position: 16
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

Margin lists the minutes each topic needs, in the order the student means to study them. A run is a set of topics taken in that order where each takes strictly longer than the one before, and the week view shows the longest such run.

The input is a count, then that many lines of one integer, the minutes for each topic. Print the length of the longest run, or 0 when there are no topics.

A worked example. Five topics needing 2, 5, 1, 2 and 3 minutes. The longest run is 1, 2, 3, so it prints 3.

The mistake to avoid is counting how often the list goes up. That counts 2 to 5 and then 1, 2, 3 as one streak, and a run may skip topics but may not go backwards. Keep, for each topic, the best run ending there, and look back at every earlier topic.

> The table is the price of the state, one loop per topic instead of one pass.

```problem
slug: longest-growing-run
title: The longest run of growing topics
difficulty: medium
topic: dp
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of topics, with 0 <= n <= 500. Each of the next n lines holds one integer, the minutes the topic needs, between 1 and 1000.

Print the length of the longest run of topics in the given order in which every topic takes strictly longer than the one before it. If there are no topics, print 0.

Example, input:


5
2
5
1
2
3


Output:


3
```

```solution python
import sys

data = sys.stdin.read().split()
n = int(data[0]) if data else 0
arr = [int(x) for x in data[1:1 + n]]
if not arr:
    print(0)
else:
    dp = [1] * n
    for i in range(1, n):
        for j in range(i):
            if arr[j] < arr[i] and dp[j] + 1 > dp[i]:
                dp[i] = dp[j] + 1
    print(max(dp))
```

```test sample
5
2
5
1
2
3
--- expected
3
```

```test sample
1
7
--- expected
1
```

```test hidden
0
--- expected
0
```

```test hidden
6
3
1
4
1
5
9
--- expected
4
```

```test hidden
8
10
9
2
5
3
7
101
18
--- expected
4
```

```test hidden
4
4
3
2
1
--- expected
1
```

```test hidden
12
1
2
3
4
5
6
7
8
9
10
11
12
--- expected
12
```

```test hidden
7
5
5
5
5
5
5
5
--- expected
1
```

```test hidden
10
3
10
2
1
20
4
6
8
5
30
--- expected
5
```

```test hidden
500
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
34
35
36
37
38
39
40
41
42
43
44
45
46
47
48
49
50
51
52
53
54
55
56
57
58
59
60
61
62
63
64
65
66
67
68
69
70
71
72
73
74
75
76
77
78
79
80
81
82
83
84
85
86
87
88
89
90
91
92
93
94
95
96
97
98
99
100
101
102
103
104
105
106
107
108
109
110
111
112
113
114
115
116
117
118
119
120
121
122
123
124
125
126
127
128
129
130
131
132
133
134
135
136
137
138
139
140
141
142
143
144
145
146
147
148
149
150
151
152
153
154
155
156
157
158
159
160
161
162
163
164
165
166
167
168
169
170
171
172
173
174
175
176
177
178
179
180
181
182
183
184
185
186
187
188
189
190
191
192
193
194
195
196
197
198
199
200
201
202
203
204
205
206
207
208
209
210
211
212
213
214
215
216
217
218
219
220
221
222
223
224
225
226
227
228
229
230
231
232
233
234
235
236
237
238
239
240
241
242
243
244
245
246
247
248
249
250
251
252
253
254
255
256
257
258
259
260
261
262
263
264
265
266
267
268
269
270
271
272
273
274
275
276
277
278
279
280
281
282
283
284
285
286
287
288
289
290
291
292
293
294
295
296
297
298
299
300
301
302
303
304
305
306
307
308
309
310
311
312
313
314
315
316
317
318
319
320
321
322
323
324
325
326
327
328
329
330
331
332
333
334
335
336
337
338
339
340
341
342
343
344
345
346
347
348
349
350
351
352
353
354
355
356
357
358
359
360
361
362
363
364
365
366
367
368
369
370
371
372
373
374
375
376
377
378
379
380
381
382
383
384
385
386
387
388
389
390
391
392
393
394
395
396
397
398
399
400
401
402
403
404
405
406
407
408
409
410
411
412
413
414
415
416
417
418
419
420
421
422
423
424
425
426
427
428
429
430
431
432
433
434
435
436
437
438
439
440
441
442
443
444
445
446
447
448
449
450
451
452
453
454
455
456
457
458
459
460
461
462
463
464
465
466
467
468
469
470
471
472
473
474
475
476
477
478
479
480
481
482
483
484
485
486
487
488
489
490
491
492
493
494
495
496
497
498
499
500
--- expected
500
```

```hint
Counting the times the list goes up is not the same as the longest run. Why not?
```

```hint
Each topic needs an answer of its own: the best run that ends exactly at that topic.
```

```hint
For each topic, look back at every earlier topic that takes less, and take the best of their answers plus one.
```
