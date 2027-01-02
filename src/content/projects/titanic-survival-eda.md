---
title: "Who survived the Titanic?"
tagline: "An exploratory analysis that lets the passenger data explain who made it off the ship."
order: 109
featured: false
category: "ai-ml"
stack: ["Python", "pandas", "Seaborn", "Matplotlib"]
what: "An exploratory data analysis of the Titanic passenger list. I inspected the data, decided how to treat its gaps, and then looked at survival one factor at a time and in combination: sex, ticket class, age and port of embarkation. The notebook closes with the features that predict survival best."
why:
  - "Good models start with understanding the data, not with the model."
  - "Missing values in Age, Cabin and Embarked can quietly bias every result."
  - "A chart often answers a question faster than a model can."
how:
  - "Loaded the data and checked its types, summary statistics and missing values."
  - "Dropped Cabin, which was 77.1% empty, and filled Embarked with the mode and Age with the median."
  - "Plotted survival, class and age distributions one variable at a time."
  - "Cross-tabulated and plotted survival by sex, class, age and port to find the strongest signals."
impact:
  - "A short written conclusion naming the strongest predictors of survival."
  - "Justified choices for every missing value, not silent defaults."
  - "A reusable EDA checklist for any new tabular dataset."
results:
  - { label: "Overall survival", value: "38.4%" }
  - { label: "Women survived", value: "74.2%" }
  - { label: "Men survived", value: "18.9%" }
  - { label: "First class survived", value: "63.0%" }
notebook: "titanic-survival-eda.ipynb"
colab: "https://colab.research.google.com/drive/1R7b_BDUGrX26dvKCpQ_g__krb18sltFs?usp=sharing"
pipeline:
  - { label: "Passenger list", detail: "891 passengers", icon: "data" }
  - { label: "Inspect", detail: "Types and gaps", icon: "explore" }
  - { label: "Impute", detail: "Drop, mode, median", icon: "clean" }
  - { label: "One variable", detail: "Distributions", icon: "explore" }
  - { label: "Relationships", detail: "Survival by group", icon: "compare" }
  - { label: "Conclude", detail: "Top predictors", icon: "eval" }
---
