// Field Notes: short study notes, grouped by project track.
// Every note comes from the notebooks and course material behind the projects on this site.

export interface Note {
  topic: string;
  gist: string;
  points: string[];
  code?: string;
  remember: string;
}
export interface NoteGroup { title: string; notes: Note[] }

export const fieldNotes: Record<string, NoteGroup[]> = {
  'ai-ml': [
    {
      title: 'Python',
      notes: [
        {
          topic: 'Input, types and f-strings',
          gist: 'Everything typed by a user arrives as text.',
          points: ['`input()` always returns a string; convert it with `int()` or `float()` before doing maths.', '`/` always returns a float, and dividing by zero raises `ZeroDivisionError`.', 'f-strings put values straight into text: `f"Total = {price * qty}"`.'],
          code: 'price = float(input("Price: "))\nqty = int(input("Quantity: "))\nprint(f"Total bill = {price * qty}")',
          remember: 'Convert first, calculate second.',
        },
        {
          topic: 'Loops, ranges and strings',
          gist: 'Most data work is a loop over something.',
          points: ['`range(start, stop, step)` stops before `stop`: `range(2, 21, 2)` gives the even numbers 2 to 20.', 'A `for` loop walks through any sequence, including the characters of a string.', '`text[::-1]` reverses a string; `.upper()`, `.lower()` and `len()` cover most clean-up.'],
          code: 'vowels = 0\nfor ch in text.lower():\n    if ch in "aeiou":\n        vowels += 1',
          remember: 'The stop value in range() is never included.',
        },
        {
          topic: 'Lists, tuples, sets and dictionaries',
          gist: 'Pick the container by what you need to do with it.',
          points: ['List: ordered and changeable. Tuple: ordered and fixed.', 'Set: unique items only; `a.intersection(b)` gives common items, `a.difference(b)` items only in `a`.', 'Dictionary: key to value lookups. `enumerate(x, start=1)` adds a counter; `zip(a, b)` walks two lists together.'],
          code: 'for i, subject in enumerate(marks, start=1):\n    print(f"{i} {subject}: {marks[subject]}")',
          remember: 'Need uniqueness? Set. Need lookup by name? Dictionary.',
        },
        {
          topic: 'Functions, files and classes',
          gist: 'Package logic once, reuse it everywhere.',
          points: ['Default parameters make arguments optional: `def greet(name, greeting="Hello")`.', 'Open a file with `"w"` to write (it overwrites) and `"r"` to read; close it, or use `with` so Python closes it for you.', 'A class bundles data and behaviour: `__init__` sets attributes on `self`, methods act on them, and `__add__` defines what `+` means.'],
          code: 'class ShoppingCart:\n    def __init__(self, name, items=None):\n        self.name = name\n        self.items = [] if items is None else items',
          remember: 'Never use a mutable default like items=[]; use None.',
        },
      ],
    },
    {
      title: 'Machine learning',
      notes: [
        {
          topic: 'Exploring a dataset first',
          gist: 'Understand the data before choosing a model.',
          points: ['Start with `head()`, `info()`, `describe()` and `isnull().sum()`.', 'Decide gaps column by column: drop a mostly empty column (Titanic Cabin was 77.1% empty), fill categories with the mode, fill skewed numbers with the median.', 'Look at one variable at a time, then at each feature against the target with counts, crosstabs and plots.'],
          remember: 'Every missing value needs a reason, not a default.',
        },
        {
          topic: 'Selecting and filtering with pandas',
          gist: 'Positions with iloc, labels with loc, conditions with masks.',
          points: ['`iloc` slices by position and excludes the end: rows 20 to 30 are `df.iloc[20:31]`.', 'Combine conditions with `&` and `|`, and wrap each one in brackets.', '`df.query("target == 1 and chol > 240")` reads like a sentence and gives the same result.'],
          code: 'high_risk = df[(df["target"] == 1) & (df["chol"] > 240)]\nlen(high_risk)  # 222 patients',
          remember: 'Brackets around every condition, or the mask breaks.',
        },
        {
          topic: 'Splitting and scaling',
          gist: 'The test set must stay unseen until the end.',
          points: ['Split into train and test before fitting anything; `stratify=y` keeps class shares equal when the target is imbalanced.', 'Fit the scaler on the training set only, then apply it to both sets.', 'Distance-based models such as KNN need scaled features; tree models do not.'],
          code: 'X_tr, X_te, y_tr, y_te = train_test_split(\n    X, y, test_size=0.2, stratify=y, random_state=42)',
          remember: 'fit on train, transform on test.',
        },
        {
          topic: 'Regression metrics',
          gist: 'Four numbers, four views of the same error.',
          points: ['MSE squares errors and punishes big misses; RMSE is its square root, in the units of the target.', 'MAE is the average absolute miss and is less sensitive to outliers.', 'R² is the share of variance the model explains. Ridge (L2) shrinks coefficients; Lasso (L1) can push some to zero.'],
          remember: 'Report RMSE or MAE for size, R² for fit.',
        },
        {
          topic: 'Classification metrics',
          gist: 'Accuracy hides the minority class.',
          points: ['Precision = TP / (TP + FP): of those flagged, how many were right.', 'Recall = TP / (TP + FN): of the real cases, how many were caught. F1 balances the two.', 'ROC-AUC measures ranking across every threshold. `class_weight="balanced"` trades precision for recall: in my churn model it lifted recall from 52% to 78%.'],
          remember: 'Missing a case costly? Optimise recall.',
        },
        {
          topic: 'Four classic classifiers',
          gist: 'Simple models, different assumptions.',
          points: ['Logistic regression turns a weighted sum into a probability with the sigmoid function.', 'KNN votes among the K nearest points; K and scaling decide how it behaves.', 'A decision tree splits on features and overfits without limits (99.8% train against 73% test in my churn work); `max_depth` and `min_samples_leaf` rein it in.', 'A random forest averages many trees built on bootstrapped rows and random feature subsets.'],
          remember: 'A big gap between train and test accuracy means overfitting.',
        },
        {
          topic: 'Learning without labels',
          gist: 'Let the structure show itself.',
          points: ['K-Means needs K; the elbow plot of inertia suggests it.', 'PCA compresses features while keeping variance: two components kept 95.8% of Iris.', 'Hierarchical clustering builds a dendrogram; DBSCAN finds dense regions and labels noise as `-1`.', 'The silhouette score checks how well separated the clusters are.'],
          remember: 'PCA reduces dimensions. It does not cluster.',
        },
        {
          topic: 'Saving a model',
          gist: 'A trained model is only useful if it can be reloaded.',
          points: ['`joblib.dump(model, "model.pkl")` writes the fitted model to disk.', '`joblib.load("model.pkl")` brings it back, ready to predict.'],
          code: 'import joblib\njoblib.dump(best_model, "diabetes_model.pkl")\nmodel = joblib.load("diabetes_model.pkl")',
          remember: 'Check the reloaded model gives the same score.',
        },
      ],
    },
    {
      title: 'Deep learning',
      notes: [
        {
          topic: 'Dense networks',
          gist: 'Layers of weighted sums with non-linear activations.',
          points: ['Scale pixels to 0 to 1 and flatten images into vectors for a dense network.', 'Hidden layers use ReLU; a softmax output gives class probabilities.', 'Batch normalisation steadies training and dropout fights overfitting; watch training against validation curves.'],
          code: 'model = keras.Sequential([\n    layers.Dense(256, activation="relu"),\n    layers.BatchNormalization(),\n    layers.Dropout(0.3),\n    layers.Dense(10, activation="softmax")])',
          remember: 'Curves that drift apart mean the model is memorising.',
        },
        {
          topic: 'Why CNNs win on images',
          gist: 'Filters that slide over the image and share their weights.',
          points: ['`Conv2D` learns small local filters, so the same pattern is found anywhere in the image.', 'Shared weights mean fewer parameters than a dense layer on raw pixels.', 'On Fashion-MNIST my CNN reached 91.0% with 167,562 trainable parameters, against 87.0% for a dense network with 235,146.'],
          remember: 'Keep the image shape; let convolutions find the patterns.',
        },
        {
          topic: 'Image pipelines and augmentation',
          gist: 'Feed images fast and show the model variety.',
          points: ['`image_dataset_from_directory` reads folders of images, resizes them and can hold back a validation split.', '`prefetch()` keeps the next batch ready while the current one trains.', 'Random flips, rotations and zoom create new views of each image, applied only during training.'],
          remember: 'Augment the training set only, never the test set.',
        },
        {
          topic: 'Transfer learning',
          gist: 'Borrow a network trained on ImageNet.',
          points: ['Feature extraction: load the backbone with `include_top=False`, freeze it and train only a new head.', 'Fine-tuning: unfreeze the backbone and train the whole network, usually with a small learning rate.', 'EarlyStopping on `val_loss` with `restore_best_weights=True` keeps the best epoch. Frozen MobileNetV2 reached 98.8% and fine-tuned EfficientNetB0 98.9%, against 83.3% for my CNN from scratch.'],
          code: 'base = keras.applications.MobileNetV2(\n    include_top=False, weights="imagenet")\nbase.trainable = False',
          remember: 'Little data? Freeze first, fine-tune later.',
        },
      ],
    },
  ],
  'ai-automation': [
    {
      title: 'Agents and integrations',
      notes: [
        {
          topic: 'Agent or chatbot?',
          gist: 'An agent can act, not only answer.',
          points: ['An agent combines a model, tools, memory and a reasoning loop.', 'A chatbot replies; an agent decides which tool to call and acts on the result.', 'Keep a human in the loop for anything that leaves the building, such as email replies.'],
          remember: 'Drafts for people, actions for agents.',
        },
        {
          topic: 'APIs',
          gist: 'Endpoint, method, headers and body.',
          points: ['REST calls name an endpoint and a method (GET, POST), with headers and an optional body.', 'Authentication comes as an API key, a Bearer token or OAuth.', 'Status codes tell the story: 200 OK, 400 bad request, 401 unauthorised, 429 too many requests, 500 server error.'],
          remember: 'Handle 429 and timeouts before they happen.',
        },
        {
          topic: 'Webhooks and JSON',
          gist: 'Let events come to you.',
          points: ['A webhook is a URL that receives an event the moment it happens, instead of polling for it.', 'JSON holds objects `{}` and arrays `[]`; reach nested values with dot notation.', 'In n8n, expressions sit inside `{{ }}` and the Code node handles anything custom.'],
          remember: 'Validate every incoming payload before using it.',
        },
        {
          topic: 'MCP and connectors',
          gist: 'One standard plug between models and tools.',
          points: ['MCP, the Model Context Protocol, works like USB-C for AI: a client connects to servers that expose tools.', 'Common servers cover the filesystem, GitHub and databases, and you can expose your own tool.', 'Claude connectors link everyday apps such as Gmail, Calendar and Drive, with permissions to review.'],
          remember: 'Give an agent tools through one standard, not many scripts.',
        },
      ],
    },
    {
      title: 'Knowledge and reliability',
      notes: [
        {
          topic: 'RAG',
          gist: 'Answer from your documents, not from memory.',
          points: ['RAG reduces hallucination by retrieving facts before generating.', 'Pipeline: ingest, chunk (size and overlap), embed, store in a vector database, retrieve by similarity, generate.', 'Cite the source passages and check answers against them.'],
          remember: 'Good chunks make good answers.',
        },
        {
          topic: 'Context engineering',
          gist: 'Give the model what it needs and nothing else.',
          points: ['A strong prompt carries instructions, examples, constraints and an output format.', 'System prompts set the role; user prompts carry the task.', 'Trim the context window to control quality and cost, and keep reusable templates.'],
          remember: 'Specify the format you want back.',
        },
        {
          topic: 'n8n and Make.com',
          gist: 'Two canvases, the same ideas.',
          points: ['n8n builds workflows from triggers and nodes; Make.com builds scenarios from modules and routes.', 'Both support branching, schedules and error handlers.'],
          remember: 'Pick the tool the client can maintain.',
        },
        {
          topic: 'Production habits',
          gist: 'What turns a demo into a dependable workflow.',
          points: ['Validate and de-duplicate input, and mask personal data before it reaches the model.', 'Retry with a timeout, check the output against a schema and retry once with the error fed back.', 'Keep a fallback route, log tokens and cost for every run, and alert a person when an API is down.'],
          remember: 'Plan the failure path first.',
        },
      ],
    },
  ],
};
