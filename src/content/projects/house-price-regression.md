---
title: "House prices: linear, ridge and lasso"
tagline: "Three regression models estimate home values and are judged on four error metrics."
order: 108
featured: false
category: "ai-ml"
stack: ["Python", "pandas", "scikit-learn", "NumPy"]
what: "A regression study on a Boston-style housing dataset loaded straight from a raw file with no headers. I named the 13 features, split the data, and trained ordinary Linear Regression against its regularised cousins, Ridge and Lasso, comparing them on MSE, RMSE, R² and MAE in one table."
why:
  - "Price estimation is the textbook regression problem, and the data is rarely tidy."
  - "Regularisation can help or hurt, and the only way to know is to measure."
  - "Each error metric tells a slightly different story about the same model."
how:
  - "Read the raw file with pandas and assigned the column names by hand."
  - "Separated the target, median home value, and made an 80/20 split."
  - "Fitted Linear, Ridge and Lasso Regression on the same training data."
  - "Computed MSE, RMSE, R² and MAE on the test set and built a comparison table."
impact:
  - "A side by side table that shows which model predicts prices best."
  - "A clear view of what Ridge and Lasso change compared with plain least squares."
  - "A compact regression template for any tabular price data."
results:
  - { label: "Best R², Linear", value: "0.669" }
  - { label: "RMSE", value: "4.93" }
  - { label: "MAE", value: "3.19" }
  - { label: "Ridge R²", value: "0.666" }
notebook: "house-price-regression.ipynb"
colab: "https://colab.research.google.com/drive/18b-i_siMJKnjdy4qNZDIOPjvsUDIUN1c?usp=sharing"
pipeline:
  - { label: "Raw file", detail: "No headers, 14 columns", icon: "data" }
  - { label: "Label", detail: "Name the features", icon: "clean" }
  - { label: "Split", detail: "80/20", icon: "split" }
  - { label: "Fit", detail: "Linear, Ridge, Lasso", icon: "model" }
  - { label: "Score", detail: "MSE, RMSE, R², MAE", icon: "compare" }
---
