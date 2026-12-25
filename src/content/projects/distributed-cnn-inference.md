---
title: Distributed CNN inference on MNIST
description: Comparing data and pipeline parallel inference across CPUs using C and MPI.
order: 4
featured: true
technologies: [C, MPI, CNNs, Distributed computing]
repository: https://github.com/rezajahadi/Pipeline-CNN-MPI
slides: 'https://docs.google.com/presentation/d/1SpQhl-RLW-35fWQhVvF0pXOWFCdKSnKZ/edit?usp=sharing&ouid=109795413513067241131&rtpof=true&sd=true'
---

## Parallelization strategies

- **Data parallelism** (`mnist_data.c`) runs the full CNN on each MPI process. Each process handles its own portion of the input with little communication between processes.
- **Pipeline parallelism** (`mnist.c`) distributes the CNN layers across MPI processes. Each stage passes intermediate results to the next, allowing computation on different inputs to overlap.

## Results

Data parallelism generally scaled better in the reported runs, with less inter-process communication. Pipeline parallelism was closer in some configurations and illustrates how splitting model stages changes processor utilization and communication costs.

<figure>
  <img src="/Picture1.png" width="947" height="569" loading="lazy" alt="Execution times fall for both CNN strategies as processor count rises. Data parallelism generally finishes sooner." />
  <figcaption>Execution time in seconds as processor count increases.</figcaption>
</figure>

<figure>
  <img src="/Picture2.png" width="947" height="569" loading="lazy" alt="Speedup increases with processor count for both approaches, with a steeper increase for data parallelism." />
  <figcaption>Measured speedup for the two strategies as processor count increases.</figcaption>
</figure>
