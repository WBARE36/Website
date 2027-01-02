---
title: "Dog or cat: three ways to teach a CNN"
tagline: "A CNN built from scratch against a frozen pretrained network and a fully fine-tuned one."
order: 104
featured: true
category: "ai-ml"
stack: ["Python", "TensorFlow", "Keras", "Transfer learning"]
what: "An image classifier that tells dogs from cats, built three ways so the trade-offs are visible. First a convolutional network trained from scratch, then a pretrained ImageNet backbone used as a frozen feature extractor, and finally a second pretrained network fine-tuned end to end. A reusable error analysis function then shows exactly where each model goes wrong."
why:
  - "Training a vision model from zero needs data and compute that most projects do not have."
  - "Transfer learning promises a shortcut, but freezing and fine-tuning behave very differently."
  - "Accuracy alone hides the pictures a model gets wrong, and those teach the most."
how:
  - "Loaded the images at 224 by 224 with an 80/20 train and validation split, normalised the pixels and used `prefetch()` for speed."
  - "Built an augmentation pipeline with random flips, rotations, zoom and one more transform, applied only during training."
  - "Trained a custom CNN with three convolutional blocks, batch normalisation and dropout, guarded by EarlyStopping on validation loss."
  - "Froze a pretrained MobileNetV2 and trained only a new head, then fully fine-tuned a pretrained EfficientNetB0."
  - "Wrote `error_analysis()` to print the classification report, draw the confusion matrix and show nine misclassified images with their confidence."
impact:
  - "A side by side table of parameters, loss, accuracy, precision, recall and F1 for all three models."
  - "A clear answer to which model to deploy and which one is cheapest to run."
  - "A reusable error analysis function I can drop into any image project."
results:
  - { label: "Fine-tuned EfficientNetB0", value: "98.9%" }
  - { label: "Frozen MobileNetV2", value: "98.8%" }
  - { label: "Custom CNN", value: "83.3%" }
  - { label: "Test images", value: "5,000" }
notebook: "dog-cat-transfer-learning.ipynb"
colab: "https://colab.research.google.com/drive/1k0HlSQAcFOx333yGT9ekXte3zjtiqaN8?usp=sharing"
pipeline:
  - { label: "Images", detail: "Dogs and cats, 224 px", icon: "data" }
  - { label: "Augment", detail: "Flip, rotate, zoom", icon: "clean" }
  - { label: "Custom CNN", detail: "3 conv blocks from scratch", icon: "model" }
  - { label: "MobileNetV2", detail: "Frozen, new head only", icon: "vision" }
  - { label: "EfficientNetB0", detail: "Fully fine-tuned", icon: "train" }
  - { label: "Compare", detail: "Metrics and error analysis", icon: "compare" }
---
