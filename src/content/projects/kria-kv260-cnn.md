---
title: CNN acceleration on the Kria KV260
description: Deploying a convolutional neural network with Vitis AI and benchmarking inference on an edge FPGA platform.
order: 3
featured: true
technologies: [Python, Vitis AI, Kria KV260, FPGA, Bash, Linux]
repository: https://github.com/rezajahadi/CNN-on-KV260
---

## Deployment

The project deploys a CNN using Vitis AI on the Kria KV260, a Zynq UltraScale+ MPSoC platform. A host script, `run_all.sh`, orchestrates the deployment steps.

## Results

The reported host CPU baseline used a fourth-generation Intel Core i7 and reached **23.8 images per second** on 10,000 images. The KV260 results varied with the number of inference threads.

- One thread reached **3,972.87 images per second**.
- Two threads reached **6,698.55 images per second**.
- Three threads reached **7,341.93 images per second**.

The highest reported throughput was roughly 300 times the CPU baseline in this experiment.
