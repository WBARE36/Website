---
title: "Heart Disease Records with pandas"
tagline: "Selecting, counting and filtering patient records to find the high-risk group."
order: 110
featured: false
category: "ai-ml"
stack: ["Python", "pandas"]
what: "A pandas workout on a heart disease dataset of patient measurements. The notebook moves from loading and inspecting the table to counting patients by diagnosis and sex, slicing it precisely with `iloc`, and filtering for a high-risk group: patients with heart disease and cholesterol above 240 mg/dl."
why:
  - "Almost every analysis starts with selecting and filtering the right rows."
  - "Medical data needs careful checks for structure and missing values."
  - "Position-based and condition-based selection solve different problems."
how:
  - "Loaded the data and showed its head, tail, shape, columns and types."
  - "Counted patients with and without heart disease, and by sex."
  - "Used `iloc` to pick rows, columns and ranges by position."
  - "Combined boolean conditions to find patients over 50 and the high-cholesterol heart disease group."
impact:
  - "A clean count of the high-risk patients that meet both conditions."
  - "A compact reference for the pandas moves I use in every project."
results:
  - { label: "Patient records", value: "1,025" }
  - { label: "With heart disease", value: "526" }
  - { label: "Older than 50", value: "710" }
  - { label: "Disease and cholesterol > 240", value: "222" }
notebook: "heart-disease-pandas.ipynb"
colab: "https://colab.research.google.com/drive/1U4fyOkETRuqsdiPzXNG-lCWtCFpxDlXw?usp=sharing"
pipeline:
  - { label: "Patient table", detail: "Heart disease records", icon: "data" }
  - { label: "Inspect", detail: "Shape, types, gaps", icon: "explore" }
  - { label: "Count", detail: "Diagnosis and sex", icon: "compare" }
  - { label: "Select", detail: "Rows and columns with iloc", icon: "feature" }
  - { label: "Filter", detail: "Age and cholesterol", icon: "eval" }
---
