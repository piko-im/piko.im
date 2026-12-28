title: Count the distinct topics
slug: count-the-distinct-topics
kind: code
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: cost-and-complexity
unit_title: COST AND COMPLEXITY
unit_position: 4
unit_level: beginner

Margin lets you tag sessions with topics. Read the first line as n, the number of tags. Read the second line as n tags separated by single spaces. Print how many different topics the week is revising.

For this input:

```text
5
a b a c b
```

print 3.

Keep a set of the tags you have seen, and print its size at the end. A thousand distinct tags took me 499,500 scans with a list and 1,000 checks with a set, for the same answer, which is why the record here is a set.

The mistake to avoid is counting with a list and a membership test. It works, and it hides a loop inside one line, so the function turns quadratic on input that looks fine at twenty tags.

```problem
slug: count-the-distinct-topics
title: Count the distinct topics
difficulty: easy
topic: hashing
time_limit_sec: 2
memory_mb: 256
```

```statement
The input has two lines. The first line is n, the number of topic tags, between 0 and 200. The second line holds n tags separated by single spaces. A tag is made of letters and digits only, up to 20 characters. When n is 0 the second line is empty. Print how many different topics the week is revising.
```

```solution python
import sys

def main():
    data = sys.stdin.read().split()
    if not data:
        print(0)
        return
    n = int(data[0])
    words = data[1:1 + n]
    print(len(set(words)))

main()
```

```test sample
5
a b a c b
--- expected
3
```

```test sample
1
x
--- expected
1
```

```test sample
3
one two three
--- expected
3
```

```test hidden
0
--- expected
0
```

```test hidden
6
hi hi hi hi hi hi
--- expected
1
```

```test hidden
4
A a A a
--- expected
2
```

```test hidden
200
t0 t1 t2 t3 t4 t5 t6 t7 t8 t9 t10 t11 t12 t13 t14 t15 t16 t17 t18 t19 t20 t21 t22 t23 t24 t25 t26 t27 t28 t29 t30 t31 t32 t33 t34 t35 t36 t37 t38 t39 t40 t41 t42 t43 t44 t45 t46 t47 t48 t49 t50 t51 t52 t53 t54 t55 t56 t57 t58 t59 t60 t61 t62 t63 t64 t65 t66 t67 t68 t69 t70 t71 t72 t73 t74 t75 t76 t77 t78 t79 t80 t81 t82 t83 t84 t85 t86 t87 t88 t89 t90 t91 t92 t93 t94 t95 t96 t97 t98 t99 t100 t101 t102 t103 t104 t105 t106 t107 t108 t109 t110 t111 t112 t113 t114 t115 t116 t117 t118 t119 t120 t121 t122 t123 t124 t125 t126 t127 t128 t129 t130 t131 t132 t133 t134 t135 t136 t137 t138 t139 t140 t141 t142 t143 t144 t145 t146 t147 t148 t149 t150 t151 t152 t153 t154 t155 t156 t157 t158 t159 t160 t161 t162 t163 t164 t165 t166 t167 t168 t169 t170 t171 t172 t173 t174 t175 t176 t177 t178 t179 t180 t181 t182 t183 t184 t185 t186 t187 t188 t189 t190 t191 t192 t193 t194 t195 t196 t197 t198 t199
--- expected
200
```

```test hidden
3
a a b
--- expected
2
```

```hint
What has to be true of a tag before it counts as a new one?
```

```hint
A set refuses duplicates by itself, so the size of the set is the answer.
```

```hint
If you count with a list, every new tag is scanned against everything kept so far.
```
