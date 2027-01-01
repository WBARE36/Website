---
title: "Handwritten Digit Classifier"
tagline: "A deep neural network that reads handwritten digits, steadied by batch normalisation and dropout."
order: 105
featured: false
category: "ai-ml"
stack: ["Python", "TensorFlow", "Keras", "Matplotlib"]
what: "A deep neural network that classifies the 70,000 handwritten digits of MNIST. The network stacks several hidden layers, with batch normalisation to keep training stable and dropout to stop it memorising the training set, and the notebook tracks every epoch so overfitting has nowhere to hide."
why:
  - "Digit recognition is the classic first test of a deep learning pipeline."
  - "Deep networks overfit quickly without regularisation."
  - "Training curves tell you more about a model than a single final score."
how:
  - "Loaded MNIST from Keras, scaled the pixels to the 0 to 1 range and flattened the 28 by 28 images."
  - "Built a dense network with two to three hidden layers, batch normalisation and dropout."
  - "Compiled it with categorical cross-entropy and Adam and trained it with a validation split."
  - "Plotted training against validation accuracy and loss, then scored the untouched test set."
impact:
  - "A working digit classifier with its final test accuracy reported."
  - "Training curves that show how batch normalisation and dropout keep the model honest."
  - "A clean, commented notebook that doubles as a deep learning starter template."
results:
  - { label: "Test accuracy", value: "98.17%" }
  - { label: "Validation accuracy", value: "98.73%" }
  - { label: "Parameters", value: "244,554" }
  - { label: "Test images", value: "10,000" }
notebook: "mnist-digit-classifier.ipynb"
colab: "https://colab.research.google.com/drive/1udPhG286duxGKLdHl7Am76-_WW3e8Nzp?usp=sharing"
pipeline:
  - { label: "MNIST", detail: "70,000 handwritten digits", icon: "data" }
  - { label: "Normalise", detail: "Scale and flatten", icon: "clean" }
  - { label: "Network", detail: "Hidden layers, BN, dropout", icon: "model" }
  - { label: "Train", detail: "Adam, validation split", icon: "train" }
  - { label: "Test", detail: "Final accuracy", icon: "eval" }
---
