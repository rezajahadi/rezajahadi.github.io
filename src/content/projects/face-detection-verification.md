---
title: Face Detection & Verification App
description: A desktop prototype that compares a live webcam image with a passenger’s stored passport photo.
order: 7
technologies: [Python, PyQt5, OpenCV, TensorFlow, SQLite]
repository: https://github.com/rezajahadi/airport-authentication/tree/master
---

## Verification workflow

A user enters a passport number in a PyQt5 interface. The application retrieves the corresponding record from SQLite and captures a live webcam image for comparison with the stored photo.

The pipeline uses Haar cascades for face detection and a fine-tuned VGG-based model for facial embeddings. It uses cosine similarity and Euclidean distance to compare embeddings. The prototype also supports adding faces and updating an OpenCV local binary patterns histogram (LBPH) recognizer.
