---
title: End-to-End AlexNet Training and Quantization on CIFAR-10
description: A PyTorch pipeline for training and quantizing AlexNet, then exporting it for deployment with Vitis AI.
order: 5
technologies: [Python, PyTorch, Torchvision, Vitis AI, INT8 quantization]
repository: https://github.com/rezajahadi/Alexnet-Cirfar10
---

## Pipeline

The project adapts AlexNet for the 10 classes in CIFAR-10. It resizes and normalizes the inputs, trains with SGD and cross-entropy loss, and evaluates accuracy and ROC AUC on 10,000 test images.

The Vitis AI `pytorch_nndct` toolkit applies 8-bit post-training quantization without changing or retraining the architecture. The pipeline automates training, calibration, testing, and export to `.xmodel`, `.onnx`, and `.jit.pt`. The project reports sub-100 ms inference latency for its Xilinx DPU deployment support.

## Results

The classification accuracy reported on the CIFAR-10 test set was **86.6%**. The project also reported a **1.00 ROC AUC** for the quantized models.

<figure>
  <img src="/alexnet_training_results.png" width="3000" height="1500" loading="lazy" alt="Training loss decreases from about 1.9 to 0.56 while test accuracy increases from about 0.41 to 0.87 over seven epochs." />
  <figcaption>Training loss and test accuracy over seven epochs on CIFAR-10.</figcaption>
</figure>
