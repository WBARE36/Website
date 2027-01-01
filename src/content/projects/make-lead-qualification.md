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
    lang: "yaml"
    content: |
      routes:
        - name: High quality
          filter: lead_score >= 8
          action: Slack alert to #hot-leads
        - name: Medium quality
          filter: lead_score >= 5 and < 8
          action: Medium Leads (CRM) sheet
        - name: Low quality
          filter: lead_score >= 1 and < 5
          action: Low Leads Archive sheet
        - name: Fallback
          filter: none
          action: Needs Review sheet
images:
  - { src: "https://drive.google.com/thumbnail?id=1XT1cdfyE-FUhep-VY3oPiMjMRL2-xGii&sz=w1600", alt: "The Make.com scenario with its four routes" }
  - { src: "https://drive.google.com/thumbnail?id=1EUlfG97NsHKXU0ApQuah_NZtUoJfEGCl&sz=w1600", alt: "Every lead logged with its AI summary and score" }
  - { src: "https://drive.google.com/thumbnail?id=17b4Re0njN54Rfm-6URMQprUFBXVYefY0&sz=w1600", alt: "A hot lead arriving in Slack" }
video: "https://drive.google.com/file/d/12RhJZUEEakNqqKtcJC9MPWJHVmoR0AHZ/preview"
docs:
  - { label: "How the router and error handling work (PDF)", href: "https://drive.google.com/file/d/19_QPiyjLxgG1YMv1Hy8dUTqOeQVbh5kN/view" }
evidence: ["Scenario blueprint JSON", "Flow screenshot", "Sheet and Slack screenshots", "Explanation PDF", "Walkthrough video"]
---
