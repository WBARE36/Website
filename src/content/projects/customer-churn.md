---
title: "Predicting customer churn"
tagline: "Four classifiers compete to flag the telecom customers who are about to leave."
order: 102
featured: true
category: "ai-ml"
stack: ["Python", "pandas", "scikit-learn", "Matplotlib"]
what: "A churn model for a telecom company, trained on the Telco Customer Churn dataset. I cleaned the raw customer table, encoded its categories and then put Logistic Regression, K-Nearest Neighbours, a Decision Tree and a Random Forest head to head, judging them the way a business would: by who they catch and who they miss."
why:
  - "Losing a customer costs far more than keeping one, so a warning before they leave is worth real money."
  - "Churners are the minority class, which makes plain accuracy a misleading score."
  - "A model the retention team cannot explain is a model they will not trust."
how:
  - "Fixed the blank `TotalCharges` values, encoded the categorical columns and scaled the numeric ones so distance-based KNN plays fair."
  - "Trained four models and tuned the obvious knobs: K from 3 to 9 for KNN, depth and leaf size for the tree, number and depth of trees for the forest."
  - "Compared every model on the confusion matrix, precision, recall, F1 and ROC-AUC, with ROC curves side by side."
  - "Set the single tree against the forest to see which features each one leans on."
impact:
  - "A clear ranking of the four models on the metrics that matter for retention."
  - "A recommendation on which model to deploy, and why recall matters more than precision here."
  - "A short list of the customer traits that drive churn, ready for a retention team to act on."
results:
  - { label: "ROC-AUC, Random Forest", value: "0.845" }
  - { label: "Test accuracy", value: "80.6%" }
  - { label: "Churners caught, balanced forest", value: "293 of 374" }
  - { label: "Customers in test set", value: "1,409" }
notebook: "customer-churn.ipynb"
colab: "https://colab.research.google.com/drive/1xxNW7t8O2emrefbqmHrew5qVNxJgmEk8?usp=sharing"
pipeline:
  - { label: "Raw data", detail: "Telco customer table", icon: "data" }
  - { label: "Clean", detail: "Blank charges, encoding, scaling", icon: "clean" }
  - { label: "Split", detail: "Train and test sets", icon: "split" }
  - { label: "Train", detail: "LogReg, KNN, Tree, Forest", icon: "model" }
  - { label: "Evaluate", detail: "Precision, recall, F1, AUC", icon: "eval" }
  - { label: "Decide", detail: "Best model for retention", icon: "compare" }
---
