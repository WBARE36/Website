---
title: "Shopping Cart Engine in Python"
tagline: "An object-oriented cart with discounts, clean receipts and carts you can add together."
order: 101
featured: false
category: "ai-ml"
stack: ["Python", "OOP"]
what: "The core of an online shop written as a Python class. Each `ShoppingCart` belongs to a customer and holds item prices. It adds and removes items with validation, totals the bill, applies a 10% discount above 3,000, prints a tidy summary, and overloads the `+` operator so two carts can merge into one."
why:
  - "Clean object design makes business rules easy to test and change."
  - "Discount logic and input checks are where real shop code usually breaks."
  - "Operator overloading turns merging two carts into one readable line."
how:
  - "Defined the class with a constructor that starts from an empty list when no items are given."
  - "Added `add_item` with a positive-price check and `remove_item` with a friendly message for missing items."
  - "Wrote `calculate_total`, `apply_discount`, `display_cart` and `clear_cart`."
  - "Overrode `__add__` so `cart_a + cart_b` returns a new combined cart."
impact:
  - "A tested, reusable cart class with the discount rule built in."
  - "Readable code that shows I can turn business rules into clean Python objects."
results:
  - { label: "Methods in the class", value: "8" }
  - { label: "Discount above", value: "3,000" }
  - { label: "Combined cart, after 10% off", value: "5,850" }
notebook: "shopping-cart-oop.ipynb"
colab: "https://colab.research.google.com/drive/1D8gLB8vvGlKcAJsU9TvrEntDzIdRR976?usp=sharing"
pipeline:
  - { label: "Customer", detail: "A new cart", icon: "code" }
  - { label: "Add items", detail: "Validated prices", icon: "data" }
  - { label: "Total", detail: "Sum with a loop", icon: "compare" }
  - { label: "Discount", detail: "10% above 3,000", icon: "eval" }
  - { label: "Merge", detail: "cart_a + cart_b", icon: "model" }
---
