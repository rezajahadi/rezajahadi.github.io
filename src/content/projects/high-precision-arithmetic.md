---
title: High-Precision Arithmetic Engine in C++
description: A console calculator that performs digit-wise arithmetic on signed integers larger than native C++ types can hold.
order: 6
technologies: [C++, Digit-wise arithmetic, Algorithms]
repository: https://github.com/rezajahadi/highPrecision-arithmetic-engine
---

## Implementation

The engine uses strings and manual digit-wise algorithms in standard C++ to accept inputs of up to 200 digits. It validates and handles signed inputs, with internal routines for trimming zeros, comparing absolute values, and tracking digit order.

The console menu exposes addition, subtraction, multiplication, division, exponentiation, and square root. The square-root implementation uses digit-wise estimation.
