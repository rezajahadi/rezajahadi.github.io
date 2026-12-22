---
title: Iris dataset analysis with SVMs and a neural network
description: Visualizing Iris species with t-SNE and comparing linear and polynomial SVMs with a neural classifier.
order: 2
technologies: [Python, Scikit-learn, Keras, Matplotlib, Seaborn]
repository: https://github.com/rezajahadi/Iris_SVM_simpleNN_comparison
---

## Experimental setup

The project uses t-SNE to visualize the dataset in two dimensions, then compares a linear SVM, a polynomial SVM, and a neural network on a 70% training and 30% test split. The experiments vary regularization and loss functions. The neural network has two hidden layers with 60 neurons each, ReLU activations, and a softmax output. It was trained for 30 epochs.

<figure>
  <img src="/SVM.png" width="650" height="520" loading="lazy" alt="Two-dimensional t-SNE scatter plot showing a distinct cluster for Iris setosa and closer clusters for the other two species." />
  <figcaption>Iris setosa separates clearly in this projection. Iris versicolor and Iris virginica appear closer together.</figcaption>
</figure>

## Results

- Linear SVM accuracy was **96%**.
- Nonlinear SVM accuracy was **95.81%**.
- Neural network accuracy was **97.77%**.
- Reported ROC AUC was **1.00** for all three models.
