title: Split the week so no day is too heavy
slug: split-the-week-so-no-day-is-too-heavy
kind: code
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: binary-search
unit_title: BINARY SEARCH
unit_position: 13
unit_level: beginner

Margin holds the week as a list of sessions in order, each with its minutes, and the reader picks how many days to spread them over. Sessions keep their order, so the question is where to cut: what is the smallest heaviest day you can arrange?

The program reads three lines. The first holds n. The second holds n minutes separated by single spaces. The third holds k, the number of days. It prints one integer, the smallest possible total for the heaviest day, when the list is cut into k contiguous runs.

Worked example. The input

```
5
7 2 5 10 8
2
```

prints

```
18
```

Cut as 7 2 5 and 10 8, the two days hold 14 and 18. No cut with two days keeps both under 18, because 10 and 8 have to sit together with at least one more session on the other side.

The mistake to avoid is starting the search at 0. No day can hold less than the heaviest single session, so the lower bound is the largest value in the list, and starting below it returns a limit nothing can meet.

```problem
slug: split-the-week-into-days
title: Split the week into days
difficulty: medium
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The input is three lines. The first holds one integer n, between 1 and 1,000. The second holds n integers separated by single spaces, each between 1 and 1,000,000,000. The third holds one integer k, between 1 and n.

Cut the list into k contiguous, non-empty runs and add the values in each run. Print the smallest possible value of the largest run total.

Example:

Input


5
7 2 5 10 8
2


Output


18
```

```solution python
import sys

def main():
    data = sys.stdin.read().split("\n")
    n = int(data[0].strip())
    mins = [int(v) for v in data[1].split()] if len(data) > 1 else []
    k = int(data[2].strip()) if len(data) > 2 else 1
    def days_needed(limit):
        days = 1
        load = 0
        for m in mins:
            if load + m > limit:
                days += 1
                load = m
            else:
                load += m
        return days
    lo, hi = max(mins), sum(mins)
    while lo < hi:
        mid = (lo + hi) // 2
        if days_needed(mid) <= k:
            hi = mid
        else:
            lo = mid + 1
    print(lo)

main()
```

```test sample
5
7 2 5 10 8
2
--- expected
18
```

```test sample
5
1 2 3 4 5
1
--- expected
15
```

```test sample
5
1 2 3 4 5
5
--- expected
5
```

```test hidden
1
10
1
--- expected
10
```

```test hidden
3
1000000000 1000000000 1000000000
3
--- expected
1000000000
```

```test hidden
4
1 1 1 1
2
--- expected
2
```

```test hidden
6
5 5 5 5 5 5
3
--- expected
10
```

```test hidden
2
1 1000000000
2
--- expected
1000000000
```

```test hidden
1000
408 617 932 699 403 939 741 11 172 725 127 373 523 150 826 575 304 30 216 180 643 799 12 420 699 895 331 29 547 907 615 194 179 844 728 665 391 634 55 690 524 309 786 679 890 588 754 20 336 303 199 74 398 735 275 105 500 509 298 858 13 688 249 60 175 681 979 341 310 513 41 898 742 75 874 181 38 11 359 255 582 328 243 703 896 986 675 253 276 301 62 231 585 417 63 631 618 268 413 733 365 693 692 795 222 345 113 241 135 970 398 584 793 795 318 986 957 340 5 608 676 400 767 144 554 370 48 924 751 747 994 443 964 561 15 267 295 633 145 125 506 476 68 436 325 342 62 6 215 235 370 847 289 142 739 865 757 622 671 284 439 363 735 950 571 37 366 799 338 151 849 764 202 41 267 542 205 129 653 620 537 101 308 62 122 861 457 914 579 960 682 239 6 731 885 480 129 231 599 237 248 60 145 34 483 266 685 943 921 584 162 232 412 258 537 916 325 156 987 491 119 32 796 899 288 52 320 312 314 564 70 429 178 133 518 23 671 211 569 206 354 440 731 845 71 207 503 525 718 635 225 771 818 733 487 75 787 871 481 643 564 87 933 840 293 874 735 105 418 758 448 485 191 200 333 583 99 320 666 76 76 119 50 628 294 338 834 954 434 366 185 199 430 5 168 598 946 345 295 972 64 923 785 10 52 272 66 550 27 844 381 399 117 719 3 96 879 807 561 378 476 91 541 851 996 720 480 327 418 674 436 162 588 233 755 732 880 484 962 858 39 362 708 33 798 870 516 793 296 244 767 396 101 558 835 213 18 506 343 318 667 182 777 887 232 477 978 732 649 341 197 557 255 784 46 398 33 31 763 331 615 366 903 594 982 475 448 696 766 267 161 604 890 402 318 579 181 503 228 382 116 621 618 717 192 865 823 866 22 383 957 43 926 592 729 458 237 471 726 783 1000 598 659 523 3 202 251 880 670 156 17 39 830 47 389 65 834 225 595 327 573 700 905 55 900 652 107 20 954 571 829 718 443 284 424 620 780 869 937 731 223 921 960 755 640 443 738 457 221 483 938 456 514 91 377 897 506 459 327 635 138 934 643 335 555 45 785 866 382 319 157 864 32 873 774 357 330 803 503 414 848 19 895 774 12 601 206 827 890 836 485 961 862 988 801 219 580 390 445 201 446 390 648 754 221 717 797 652 225 175 726 389 351 616 651 279 181 669 887 424 192 906 107 657 448 741 665 40 144 929 235 498 512 401 776 582 415 416 877 661 94 887 304 592 953 447 880 656 785 860 977 670 844 281 242 43 601 35 458 2 719 278 331 313 543 509 906 816 39 661 250 725 747 878 548 304 623 663 483 759 99 42 373 22 357 367 636 54 570 868 831 149 586 847 505 320 98 31 189 741 195 156 455 685 830 949 364 76 506 518 299 534 812 365 328 683 722 541 88 446 470 802 716 311 266 853 76 818 675 312 241 454 760 967 486 641 971 794 436 193 544 947 91 524 184 8 368 499 59 738 373 264 657 828 791 689 225 399 881 951 606 142 858 440 11 682 151 376 990 572 815 101 535 567 466 24 380 294 26 112 132 169 245 119 95 252 278 710 587 916 432 778 410 297 994 830 377 461 707 263 330 930 735 457 171 901 109 19 22 527 734 989 454 153 392 670 334 123 316 858 222 341 227 950 429 908 394 294 246 975 657 907 856 759 776 294 892 541 777 821 555 168 485 711 419 303 361 858 951 126 368 152 953 339 592 503 735 11 569 173 34 139 461 397 434 395 723 108 507 220 629 720 730 739 980 895 180 295 579 114 837 46 278 563 389 761 947 524 815 626 743 415 685 195 780 571 751 35 831 370 618 200 588 905 685 45 665 615 728 160 640 80 401 773 329 669 36 115 763 542 102 503 82 654 144 407 968 892 533 427 301 571 857 886 687 674 178 6 183 665 261 425 145 103 449 440 581 717 252 109 601 810 462 500 601 993 755 331 882 416 293 19 561 81 675 287 382 788 90 386 719 575 826 995 405 419 107 581 118 104 316 592 596 993 143 3 313 728 267 941 346 548 460 200 136 723 424 897 365 580 665 595 813 783 17 876 874 407 96 302 727 96 620 957 976 273 467 782 900 409 25 353 705 997 906 769 796 736 219 584 541 944 558 601 888 891 838 395 275 902 549 765 802 643 975 42 918 392 132 190 442 142 644 71 269 867 829 352 863 712 110 205 474 635 367 404 88 663 885 500 391 939 615 672 66 793 208 702 856 75
7
--- expected
70165
```

```hint
You are choosing a limit and asking how many days that limit needs, which is a question with a yes or no answer.
```

```hint
A bigger limit never needs more days, so the answer is monotone and can be found by halving.
```

```hint
The smallest limit worth trying is the heaviest session, and the largest is the sum of everything.
```
