---
title: Decisions, and a fight
unit: 4
unitTitle: "Decisions"
order: 4
minutes: 15
tags: [functions, conditionals]
hero:
  line: "Make the program choose, then play it"
starter: |
  def attack(target, hp, damage):
      # Return "Troll falls." when hp - damage is 0 or less.
      # Otherwise return "Troll has 4 hp left." with the real number.
      return target + " has " + str(hp) + " hp left."

  print(attack("Troll", 10, 3))
  print(attack("Troll", 10, 10))
solution: |
  def attack(target, hp, damage):
      hp = hp - damage
      if hp <= 0:
          return target + " falls."
      return target + " has " + str(hp) + " hp left."

  print(attack("Troll", 10, 3))
  print(attack("Troll", 10, 10))
checks:
  - name: A hit that leaves health returns the remaining health
    kind: python
    code: |
      assert attack("Troll", 10, 3) == "Troll has 7 hp left.", "10 hp minus 3 damage should leave 7"
  - name: A hit that takes the last health ends the fight
    kind: python
    code: |
      assert attack("Troll", 10, 10) == "Troll falls.", "damage equal to health should end the fight"
      assert attack("Troll", 4, 9) == "Troll falls.", "overkill should still end the fight, not go negative"
  - name: The program prints both outcomes
    kind: output_contains
    value: "Troll falls."
---

## Programs that choose

So far every line ran. Real programs decide. That is what `if` is for:

```python
hp = 10 - 3
if hp <= 0:
    print("It falls.")
else:
    print("It is still standing.")
```

`<=` is "less than or equal to". The indented block under `if` runs only when the test is true; the block under `else` runs only when it is false. Exactly one of them runs, never both.

## Turning a value into text

```python
str(7)   # "7"
```

Numbers and strings are different types, and `+` refuses to glue a number onto text. `str` converts. That is why the starter code has `str(hp)` in it.

## Assignment

1. Read the starter. It returns the "still standing" line for every hit, including the one that should end the fight.
2. Subtract the damage from `hp` first, and store the result back in `hp`.
3. Add the `if hp <= 0:` branch that returns `target + " falls."`.
4. Press [[Run]]. You should see one line where the troll survives and one where it falls.
5. Press [[Submit|gold]]. The checks include an overkill case, so a fight that goes to `-5 hp` will fail.

> The order matters. `if hp <= 0` has to come before the line that returns "hp left", otherwise the surviving message wins every time and the fight never ends.
