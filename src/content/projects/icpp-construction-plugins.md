---
title: "ICPP: Intelligent Construction Project Plugins"
tagline: "Six open-source plugins that teach AI models to review real construction project records."
order: 200
featured: true
category: "tools"
stack: ["Python", "Claude Code", "Codex", "ChatGPT", "Gemini CLI", "MIT licence"]
what: "ICPP turns a general AI model into a careful construction reviewer. It bundles six plugins and 85 workflows that start from the records a project already has, such as a drawing, a Primavera P6 schedule, a site photo or an RFI log, and trace every finding back to the row or sheet it came from. Results land in an Excel workbook and in marked copies of the drawings."
why:
  - "General AI models know little about bids, contracts, RFIs or schedules, and they answer confidently anyway."
  - "The same words mean different things on site: a WBS part, an activity and a cost item can all be called \"Block Wall\"."
  - "A review is only useful if each finding points to the record behind it."
how:
  - "**Six plugins, 85 workflows** cover the project from the first idea to the final account, with the deepest support before construction starts: 56 of the 85 workflows serve pre-construction."
  - "Each workflow **defines its terms first**, and the model reads the glossary before it touches the data."
  - "One-word requests such as `rfi`, `cost`, `drawing`, `safety` or `all` run the matching review."
  - "Schedule reviews check a Primavera P6 file against the **DCMA 14 points** and trace the driving chain."
  - "It runs in Claude Code, the Claude app, Codex, ChatGPT and Gemini CLI, or offline with the Studio launcher."
impact:
  - "Planners, estimators, site engineers and owners get a traceable review from the records they already keep."
  - "Free and open source under the MIT licence, so anyone can install, fork or extend it."
results:
  - { label: "Plugins", value: "6" }
  - { label: "Workflows", value: "85" }
  - { label: "Serve pre-construction", value: "56" }
  - { label: "Licence", value: "MIT" }
repo: "https://github.com/WBARE36/Construction-Project-management-Plugins"
website: "https://wbare36.github.io/Construction-Project-management-Plugins/"
docs:
  - { label: "View on GitHub", href: "https://github.com/WBARE36/Construction-Project-management-Plugins" }
pipeline:
  - { label: "Your records", detail: "Drawings, P6, RFIs, costs", icon: "data" }
  - { label: "Pick a review", detail: "rfi, cost, drawing, all", icon: "split" }
  - { label: "Glossary first", detail: "Every word defined", icon: "feature" }
  - { label: "Check", detail: "85 workflows", icon: "eval" }
  - { label: "Report", detail: "Excel and marked PDFs", icon: "save" }
---
