title: A full narration, said out loud
slug: a-full-narration
kind: reading
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: working-through-a-problem-out-loud
unit_title: WORKING THROUGH A PROBLEM OUT LOUD
unit_position: 21
unit_level: beginner

The problem: given prices for one stock on consecutive days, return the largest profit from buying on one day and selling on a later day. If no profit is possible, return zero.

Here is how it sounds in the room.

> I have daily prices and I want the biggest rise from an earlier day to a later day, and if prices only fall I return zero. Nothing says the list is non-empty, so I will assume non-empty and handle empty at the end. Brute force is every pair, buy at i, sell at j with j after i, about n squared over two pairs, so quadratic time and constant space. The waste is that for every buying day I rescan the rest. So one pass, keeping the cheapest day so far and the best profit so far.

Two hundred words, a minute to say, every sentence checkable.

It prints 5 and then 0. Five is buy at 1 and sell at 6. Zero is the falling list, where the best you can do is not trade.
