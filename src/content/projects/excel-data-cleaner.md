---
title: "Messy Excel Data Cleaner"
tagline: "Upload a chaotic customer spreadsheet and get a clean one back."
order: 3
category: "ai-automation"
stack: ["n8n", "Form trigger", "JavaScript Code nodes", "Excel"]
what: "Every business has this file somewhere: a customer list full of empty rows, the same person three times, names in random capitals, broken emails, fake phone numbers and dates written five different ways. I built a workflow that takes that file through a simple upload form and returns a clean `clean_customers.xlsx`, along with a report of what it fixed."
why:
  - "Bad data spoils everything built on top of it. Emails bounce, the CRM fills with duplicates and reports stop making sense."
  - "Fixing it by hand in Excel is slow and boring, and it is easy to miss things."
  - "Clients often hand over exactly this kind of file before any real automation work can start."
how:
  - "An **n8n** form receives the file, and a chain of JavaScript **Code nodes** cleans it one rule at a time."
  - "Empty rows go, extra spaces are trimmed, and names and cities switch to proper case."
  - "Emails are checked for a valid format, and only real Bangladeshi mobile numbers stay: they must start with 01 and have exactly 11 digits."
  - "Every date is rewritten as `YYYY-MM-DD`."
  - "Duplicates are removed by email or phone, keeping the first record."
  - "The clean data goes back into Excel with fixed columns, and a summary report counts every removed row and the reason for it."
impact:
  - "Hours of spreadsheet cleanup become one upload."
  - "The result is the same every time, with no tired-eyes mistakes."
  - "The report shows the client exactly what changed and why."
  - "It works as the first step for any lead-generation, CRM or email campaign."
flow:
  steps:
    - { label: "Upload form", kind: "trigger" }
    - { label: "Read Excel", kind: "data" }
    - { label: "Trim and fix case", kind: "logic" }
    - { label: "Check emails and phones", kind: "logic" }
    - { label: "Standard dates", kind: "logic" }
    - { label: "Remove duplicates", kind: "logic" }
    - { label: "clean_customers.xlsx", kind: "output" }
  routes:
    - { label: "Summary report", kind: "output" }
images:
  - { src: "https://drive.google.com/thumbnail?id=13vKy9pHRAhKyNRa3ULSIGw6SikrF06s8&sz=w1600", alt: "The full cleaning chain, one rule per node" }
video: "https://drive.google.com/file/d/1JQQlEOkvEWavx3VdaQ425lHKf86vrWyd/preview"
evidence: ["Workflow diagram", "Exported workflow JSON", "Messy and clean Excel files", "Summary report", "Screen recording"]
---
