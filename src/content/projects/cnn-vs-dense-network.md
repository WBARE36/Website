---
title: "Why CNNs win on images"
tagline: "The same image task solved twice, with a dense network and with a CNN, to see why convolutions matter."
order: 103
featured: false
category: "ai-ml"
stack: ["Python", "TensorFlow", "Keras", "Matplotlib"]
what: "A controlled experiment on Fashion-MNIST, 28 by 28 pictures of clothing in 10 classes. I trained a plain fully connected network as a baseline, then a convolutional network with pooling and regularisation, and compared them on accuracy, parameter count and the mistakes they make. The notebook ends with a written reflection on why the CNN wins."
why:
  - "A dense network treats an image as a flat list of numbers and throws away its shape."
  - "Convolutions keep spatial patterns, but the gain is easier to believe when you measure it."
  - "Parameter count matters once a model has to run somewhere real."
how:
  - "Loaded and normalised the images, showed ten labelled samples and made train, validation and test splits."
  - "Trained a baseline of Flatten, Dense ReLU layers and Softmax, and plotted its loss and accuracy curves."
  - "Trained a CNN with two or more Conv2D and MaxPooling blocks plus Dropout or Batch Normalisation, with the same curves."
  - "Compared test accuracy and trainable parameters, drew the CNN confusion matrix and studied five images it got wrong."
impact:
  - "Evidence that the CNN is more accurate with fewer parameters."
  - "A 300 to 400 word reflection on overfitting and on what to try next."
  - "A template for fair model comparisons: same data, same splits, same plots."
results:
  - { label: "CNN test accuracy", value: "91.0%" }
  - { label: "Dense network", value: "87.0%" }
  - { label: "CNN trainable parameters", value: "167,562" }
  - { label: "Dense trainable parameters", value: "235,146" }
notebook: "cnn-vs-dense-network.ipynb"
colab: "https://colab.research.google.com/drive/15ESiF92IyveG3z-0ixTZU-umoyGN6tu5?usp=sharing"
pipeline:
  - { label: "Fashion-MNIST", detail: "10 clothing classes", icon: "data" }
  - { label: "Prepare", detail: "Normalise and split", icon: "split" }
  - { label: "Dense baseline", detail: "Flatten and Dense", icon: "model" }
  - { label: "CNN", detail: "Conv, pool, dropout", icon: "vision" }
  - { label: "Evaluate", detail: "Accuracy and parameters", icon: "eval" }
  - { label: "Reflect", detail: "Why CNNs win", icon: "compare" }
---
