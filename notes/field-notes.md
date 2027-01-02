# Field notes

My short study notes from the Python, machine learning, deep learning and automation work on my website. Kept for myself.

## Contents

- AI & ML engineering
  - Python (4 notes)
  - Machine learning (8 notes)
  - Deep learning (4 notes)
- AI automation
  - Agents and integrations (4 notes)
  - Knowledge and reliability (4 notes)

---

# AI & ML engineering

## Python

### 01. Input, types and f-strings

*Everything typed by a user arrives as text.*

- `input()` always returns a string; convert it with `int()` or `float()` before doing maths.
- `/` always returns a float, and dividing by zero raises `ZeroDivisionError`.
- f-strings put values straight into text: `f"Total = {price * qty}"`.

```python
price = float(input("Price: "))
qty = int(input("Quantity: "))
print(f"Total bill = {price * qty}")
```

> **Remember:** Convert first, calculate second.

### 02. Loops, ranges and strings

*Most data work is a loop over something.*

- `range(start, stop, step)` stops before `stop`: `range(2, 21, 2)` gives the even numbers 2 to 20.
- A `for` loop walks through any sequence, including the characters of a string.
- `text[::-1]` reverses a string; `.upper()`, `.lower()` and `len()` cover most clean-up.

```python
vowels = 0
for ch in text.lower():
    if ch in "aeiou":
        vowels += 1
```

> **Remember:** The stop value in range() is never included.

### 03. Lists, tuples, sets and dictionaries

*Pick the container by what you need to do with it.*

- List: ordered and changeable. Tuple: ordered and fixed.
- Set: unique items only; `a.intersection(b)` gives common items, `a.difference(b)` items only in `a`.
- Dictionary: key to value lookups. `enumerate(x, start=1)` adds a counter; `zip(a, b)` walks two lists together.

```python
for i, subject in enumerate(marks, start=1):
    print(f"{i} {subject}: {marks[subject]}")
```

> **Remember:** Need uniqueness? Set. Need lookup by name? Dictionary.

### 04. Functions, files and classes

*Package logic once, reuse it everywhere.*

- Default parameters make arguments optional: `def greet(name, greeting="Hello")`.
- Open a file with `"w"` to write (it overwrites) and `"r"` to read; close it, or use `with` so Python closes it for you.
- A class bundles data and behaviour: `__init__` sets attributes on `self`, methods act on them, and `__add__` defines what `+` means.

```python
class ShoppingCart:
    def __init__(self, name, items=None):
        self.name = name
        self.items = [] if items is None else items
```

> **Remember:** Never use a mutable default like items=[]; use None.

## Machine learning

### 05. Exploring a dataset first

*Understand the data before choosing a model.*

- Start with `head()`, `info()`, `describe()` and `isnull().sum()`.
- Decide gaps column by column: drop a mostly empty column (Titanic Cabin was 77.1% empty), fill categories with the mode, fill skewed numbers with the median.
- Look at one variable at a time, then at each feature against the target with counts, crosstabs and plots.

> **Remember:** Every missing value needs a reason, not a default.

### 06. Selecting and filtering with pandas

*Positions with iloc, labels with loc, conditions with masks.*

- `iloc` slices by position and excludes the end: rows 20 to 30 are `df.iloc[20:31]`.
- Combine conditions with `&` and `|`, and wrap each one in brackets.
- `df.query("target == 1 and chol > 240")` reads like a sentence and gives the same result.

```python
high_risk = df[(df["target"] == 1) & (df["chol"] > 240)]
len(high_risk)  # 222 patients
```

> **Remember:** Brackets around every condition, or the mask breaks.

### 07. Splitting and scaling

*The test set must stay unseen until the end.*

- Split into train and test before fitting anything; `stratify=y` keeps class shares equal when the target is imbalanced.
- Fit the scaler on the training set only, then apply it to both sets.
- Distance-based models such as KNN need scaled features; tree models do not.

```python
X_tr, X_te, y_tr, y_te = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42)
```

> **Remember:** fit on train, transform on test.

### 08. Regression metrics

*Four numbers, four views of the same error.*

- MSE squares errors and punishes big misses; RMSE is its square root, in the units of the target.
- MAE is the average absolute miss and is less sensitive to outliers.
- R² is the share of variance the model explains. Ridge (L2) shrinks coefficients; Lasso (L1) can push some to zero.

> **Remember:** Report RMSE or MAE for size, R² for fit.

### 09. Classification metrics

*Accuracy hides the minority class.*

- Precision = TP / (TP + FP): of those flagged, how many were right.
- Recall = TP / (TP + FN): of the real cases, how many were caught. F1 balances the two.
- ROC-AUC measures ranking across every threshold. `class_weight="balanced"` trades precision for recall: in my churn model it lifted recall from 52% to 78%.

> **Remember:** Missing a case costly? Optimise recall.

### 10. Four classic classifiers

*Simple models, different assumptions.*

- Logistic regression turns a weighted sum into a probability with the sigmoid function.
- KNN votes among the K nearest points; K and scaling decide how it behaves.
- A decision tree splits on features and overfits without limits (99.8% train against 73% test in my churn work); `max_depth` and `min_samples_leaf` rein it in.
- A random forest averages many trees built on bootstrapped rows and random feature subsets.

> **Remember:** A big gap between train and test accuracy means overfitting.

### 11. Learning without labels

*Let the structure show itself.*

- K-Means needs K; the elbow plot of inertia suggests it.
- PCA compresses features while keeping variance: two components kept 95.8% of Iris.
- Hierarchical clustering builds a dendrogram; DBSCAN finds dense regions and labels noise as `-1`.
- The silhouette score checks how well separated the clusters are.

> **Remember:** PCA reduces dimensions. It does not cluster.

### 12. Saving a model

*A trained model is only useful if it can be reloaded.*

- `joblib.dump(model, "model.pkl")` writes the fitted model to disk.
- `joblib.load("model.pkl")` brings it back, ready to predict.

```python
import joblib
joblib.dump(best_model, "diabetes_model.pkl")
model = joblib.load("diabetes_model.pkl")
```

> **Remember:** Check the reloaded model gives the same score.

## Deep learning

### 13. Dense networks

*Layers of weighted sums with non-linear activations.*

- Scale pixels to 0 to 1 and flatten images into vectors for a dense network.
- Hidden layers use ReLU; a softmax output gives class probabilities.
- Batch normalisation steadies training and dropout fights overfitting; watch training against validation curves.

```python
model = keras.Sequential([
    layers.Dense(256, activation="relu"),
    layers.BatchNormalization(),
    layers.Dropout(0.3),
    layers.Dense(10, activation="softmax")])
```

> **Remember:** Curves that drift apart mean the model is memorising.

### 14. Why CNNs win on images

*Filters that slide over the image and share their weights.*

- `Conv2D` learns small local filters, so the same pattern is found anywhere in the image.
- Shared weights mean fewer parameters than a dense layer on raw pixels.
- On Fashion-MNIST my CNN reached 91.0% with 167,562 trainable parameters, against 87.0% for a dense network with 235,146.

> **Remember:** Keep the image shape; let convolutions find the patterns.

### 15. Image pipelines and augmentation

*Feed images fast and show the model variety.*

- `image_dataset_from_directory` reads folders of images, resizes them and can hold back a validation split.
- `prefetch()` keeps the next batch ready while the current one trains.
- Random flips, rotations and zoom create new views of each image, applied only during training.

> **Remember:** Augment the training set only, never the test set.

### 16. Transfer learning

*Borrow a network trained on ImageNet.*

- Feature extraction: load the backbone with `include_top=False`, freeze it and train only a new head.
- Fine-tuning: unfreeze the backbone and train the whole network, usually with a small learning rate.
- EarlyStopping on `val_loss` with `restore_best_weights=True` keeps the best epoch. Frozen MobileNetV2 reached 98.8% and fine-tuned EfficientNetB0 98.9%, against 83.3% for my CNN from scratch.

```python
base = keras.applications.MobileNetV2(
    include_top=False, weights="imagenet")
base.trainable = False
```

> **Remember:** Little data? Freeze first, fine-tune later.

---

# AI automation

## Agents and integrations

### 17. Agent or chatbot?

*An agent can act, not only answer.*

- An agent combines a model, tools, memory and a reasoning loop.
- A chatbot replies; an agent decides which tool to call and acts on the result.
- Keep a human in the loop for anything that leaves the building, such as email replies.

> **Remember:** Drafts for people, actions for agents.

### 18. APIs

*Endpoint, method, headers and body.*

- REST calls name an endpoint and a method (GET, POST), with headers and an optional body.
- Authentication comes as an API key, a Bearer token or OAuth.
- Status codes tell the story: 200 OK, 400 bad request, 401 unauthorised, 429 too many requests, 500 server error.

> **Remember:** Handle 429 and timeouts before they happen.

### 19. Webhooks and JSON

*Let events come to you.*

- A webhook is a URL that receives an event the moment it happens, instead of polling for it.
- JSON holds objects `{}` and arrays `[]`; reach nested values with dot notation.
- In n8n, expressions sit inside `{{ }}` and the Code node handles anything custom.

> **Remember:** Validate every incoming payload before using it.

### 20. MCP and connectors

*One standard plug between models and tools.*

- MCP, the Model Context Protocol, works like USB-C for AI: a client connects to servers that expose tools.
- Common servers cover the filesystem, GitHub and databases, and you can expose your own tool.
- Claude connectors link everyday apps such as Gmail, Calendar and Drive, with permissions to review.

> **Remember:** Give an agent tools through one standard, not many scripts.

## Knowledge and reliability

### 21. RAG

*Answer from your documents, not from memory.*

- RAG reduces hallucination by retrieving facts before generating.
- Pipeline: ingest, chunk (size and overlap), embed, store in a vector database, retrieve by similarity, generate.
- Cite the source passages and check answers against them.

> **Remember:** Good chunks make good answers.

### 22. Context engineering

*Give the model what it needs and nothing else.*

- A strong prompt carries instructions, examples, constraints and an output format.
- System prompts set the role; user prompts carry the task.
- Trim the context window to control quality and cost, and keep reusable templates.

> **Remember:** Specify the format you want back.

### 23. n8n and Make.com

*Two canvases, the same ideas.*

- n8n builds workflows from triggers and nodes; Make.com builds scenarios from modules and routes.
- Both support branching, schedules and error handlers.

> **Remember:** Pick the tool the client can maintain.

### 24. Production habits

*What turns a demo into a dependable workflow.*

- Validate and de-duplicate input, and mask personal data before it reaches the model.
- Retry with a timeout, check the output against a schema and retry once with the error fed back.
- Keep a fallback route, log tokens and cost for every run, and alert a person when an API is down.

> **Remember:** Plan the failure path first.
