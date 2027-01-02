---
title: "Diabetes risk classifier"
tagline: "Medical measurements in, a diabetes prediction out, and the best model saved for reuse."
order: 107
featured: false
category: "ai-ml"
stack: ["Python", "scikit-learn", "joblib", "Matplotlib"]
what: "A classifier that predicts diabetes from routine medical measurements in the Pima Indians Diabetes dataset. Several models are trained and compared on accuracy, precision, recall, F1 and ROC-AUC, their ROC curves are drawn together, and the winner is saved with joblib so it can be loaded and used later."
why:
  - "Early screening matters, and missing a true case is costly."
  - "Different models trade recall against precision in different ways."
  - "A model is only useful if it can be saved and served, not just trained."
how:
  - "Explored the data: shape, summary statistics and missing values."
  - "Separated features and target and made an 80/20 train and test split."
  - "Trained five classifiers and scored each on accuracy, precision, recall, F1 and ROC-AUC."
  - "Plotted the ROC curves together, picked the best model and saved it with `joblib.dump()`."
impact:
  - "A ranked comparison of the models, with ROC curves to back it up."
  - "A saved model file, ready to load into an app or an API."
  - "A repeatable pattern for medical-style binary classification."
results:
  - { label: "Best ROC-AUC, Random Forest", value: "0.817" }
  - { label: "Its accuracy", value: "74.7%" }
  - { label: "Classifiers compared", value: "5" }
  - { label: "Test patients", value: "154" }
notebook: "diabetes-prediction.ipynb"
colab: "https://colab.research.google.com/drive/1S_RV8GX8Nc7Li6FJcafUQghBP99KWLVW?usp=sharing"
pipeline:
  - { label: "Patient data", detail: "Pima diabetes records", icon: "data" }
  - { label: "Explore", detail: "Stats and missing values", icon: "explore" }
  - { label: "Split", detail: "80/20 train and test", icon: "split" }
  - { label: "Train", detail: "Five classifiers", icon: "model" }
  - { label: "ROC", detail: "Curves and AUC", icon: "eval" }
  - { label: "Save", detail: "Best model with joblib", icon: "save" }
---
