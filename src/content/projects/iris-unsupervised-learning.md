---
title: "Finding Species Without Labels"
tagline: "K-Means, PCA, hierarchical clustering and DBSCAN try to rediscover iris species on their own."
order: 106
featured: false
category: "ai-ml"
stack: ["Python", "scikit-learn", "SciPy", "Matplotlib"]
what: "An unsupervised learning study on the Iris flower measurements. The species labels stay hidden, and four methods try to find the natural groups by themselves: K-Means with the elbow method, K-Means on a PCA projection, agglomerative clustering with a dendrogram, and density-based DBSCAN, which can also flag outliers."
why:
  - "Most real data arrives without labels."
  - "Each clustering method assumes something different about what a group looks like."
  - "Four measurements are hard to picture, so dimensionality reduction is needed to see the structure."
how:
  - "Loaded the data into pandas, checked types and missing values and scaled the features."
  - "Chose the number of K-Means clusters with the elbow plot of inertia."
  - "Reduced four features to two principal components, reported the explained variance and clustered again."
  - "Built a dendrogram with SciPy, then tuned `eps` and `min_samples` for DBSCAN and counted the noise points."
impact:
  - "A comparison table of clusters found and noise detected for every method."
  - "Plots that show which method separates the groups most cleanly."
  - "A plain explanation of when to reach for K-Means, hierarchical clustering or DBSCAN."
results:
  - { label: "Variance kept by 2 PCs", value: "95.8%" }
  - { label: "Silhouette, K-Means", value: "0.460" }
  - { label: "Silhouette, after PCA", value: "0.509" }
  - { label: "DBSCAN noise points", value: "26" }
notebook: "iris-unsupervised-learning.ipynb"
colab: "https://colab.research.google.com/drive/1QTN0n6dj7PNuMGYtx7wwndvQjzCni82z?usp=sharing"
pipeline:
  - { label: "Measurements", detail: "150 flowers, 4 features", icon: "data" }
  - { label: "Scale", detail: "Standardise features", icon: "clean" }
  - { label: "K-Means", detail: "Elbow method", icon: "cluster" }
  - { label: "PCA", detail: "4 features to 2", icon: "feature" }
  - { label: "Hierarchy", detail: "Dendrogram", icon: "cluster" }
  - { label: "DBSCAN", detail: "Density and noise", icon: "compare" }
---
