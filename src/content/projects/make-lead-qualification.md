---
title: "AI Lead Qualification and CRM Routing"
tagline: "Every new lead gets scored by AI and sent to the right place within seconds."
order: 7
category: "ai-automation"
stack: ["Make.com", "Make AI Toolkit", "Router and filters", "Google Sheets", "Slack"]
what: "A Make.com automation for a training company. It picks up each enquiry from a Google Form, asks AI to read it, scores it from 1 to 10 and sends it where it belongs: hot leads to Slack, warm leads to the CRM sheet and cold leads to an archive."
why:
  - "Sales staff read every enquiry by hand before deciding whom to call first."
  - "Serious buyers waited in the same queue as casual browsers, and some lost interest."
  - "If the AI step failed, a lead could vanish without anyone noticing."
how:
  - "The **Make.com** scenario watches for new form responses and hands each one to the Make AI Toolkit."
  - "The AI returns a summary, the lead's intent, a score and a suggested next step as structured JSON."
  - "Every lead is saved in an All Leads sheet first, so nothing gets lost."
  - "A **Router** with number filters that never overlap sends each lead down exactly one path. A score of 8 or more triggers a Slack alert, 5 to 7 goes to the CRM sheet, 1 to 4 goes to the archive, and anything else lands in Needs Review."
  - "If the AI call or the JSON parsing fails, the scenario gives the lead a score of 0 and keeps going, so it still reaches Needs Review. Failed runs are also saved to fix later."
impact:
  - "Sales reps see their best leads first, in Slack, where they already work."
  - "No enquiry is dropped, even when the AI service is down."
  - "Scoring is consistent instead of based on gut feeling, and the log gives managers a clear view of the pipeline."
flow:
  steps:
    - { label: "Google Form reply", kind: "trigger" }
    - { label: "AI reads and scores", kind: "ai" }
    - { label: "Parse JSON", kind: "data" }
    - { label: "All Leads log", kind: "data" }
    - { label: "Router", kind: "logic" }
  routes:
    - { label: "8+ Slack alert", kind: "output" }
    - { label: "5 to 7 CRM sheet", kind: "output" }
    - { label: "1 to 4 Archive", kind: "data" }
    - { label: "0 Needs Review", kind: "error" }
code:
  - label: "Router filters"
    lang: "text"
    content: |
      Route            Filter on lead score      Action
      High quality     8 or more                 Slack alert to #hot-leads
      Medium quality   5 or more and below 8     Medium Leads (CRM) sheet
      Low quality      1 or more and below 5     Low Leads Archive sheet
      Fallback         no condition              Needs Review sheet
evidence: ["Scenario blueprint JSON", "Flow screenshot", "Sheet and Slack screenshots", "Explanation PDF", "Walkthrough video"]
---
