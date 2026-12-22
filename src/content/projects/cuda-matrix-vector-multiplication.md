---
title: Parallel matrix-vector multiplication on GPU
description: A CUDA benchmark for row-wise matrix-vector multiplication across thread block sizes.
order: 1
featured: true
technologies: [CUDA, C, Bash]
repository: https://github.com/rezajahadi/cuda-matrix-multiplication
---

## Implementation

The CUDA kernel decomposes the calculation by row. Each thread computes a dot product between one matrix row and the input vector. The benchmark compares GPU runtime against a CPU implementation while varying `threads_per_block` from 32 to 640.

## Results

The best speedup was about **2.9×** at 64 threads per block. Beyond that point, the GPU advantage declined and approached parity with the CPU at 640 threads per block in this benchmark.

<figure>
  <img src="/images/cuda-speedup.png" width="977" height="486" loading="lazy" alt="CUDA speedup peaks near 2.9 at 64 threads per block, then declines to about 1 at 640 threads." />
  <figcaption>GPU speedup relative to the CPU baseline by threads per block.</figcaption>
</figure>
