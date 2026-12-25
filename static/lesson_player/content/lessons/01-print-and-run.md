---
title: Print, and run
unit: 1
unitTitle: "Say something"
order: 1
minutes: 5
tags: [basics]
hero:
  line: "The first line of Python you will ever run"
starter: |
  # Change the words in the quotes, then press Run.
  print("Hello, world!")
solution: |
  print("Hello, Fallout!")
checks:
  - name: It prints the greeting
    kind: output_contains
    value: "Hello, Fallout!"
  - name: It prints that one line and nothing else
    kind: output_equals
    value: "Hello, Fallout!"
---

## Let's start with one line

Python does what you tell it, one line at a time, from the top down. The line already in the editor is a **function call**: `print` is the name of something Python knows how to do, and whatever sits inside the brackets is what you hand it.

The words inside the quotes are text. Python calls text a *string*, and the quotes are what tell it "this is text, not a name to look up".

[[Run]] runs your code and shows you what it printed. [[Submit|gold]] runs it and then checks it against what this lesson expects.

## Assignment

1. Press [[Run]] and look at the output panel. That is your program, running.
2. Change the text inside the quotes so it reads `Hello, Fallout!`
3. Press [[Submit|gold]]. The checks underneath the output are the lesson grading you, not me being polite.

> If you forget the closing quote, Python stops with a `SyntaxError`. That is not a failure of yours, it is Python telling you exactly which line it could not read.

## Where this goes

Every program you will write for the rest of the course is this same shape: something goes in, Python does work, something comes out. The next lesson gives those values names.
