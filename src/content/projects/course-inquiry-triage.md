---
title: "Course Inquiry Auto-Triage Bot"
tagline: "Lead triage for Bangla, English and Banglish: tested, secured and costed."
order: 9
featured: true
category: "ai-automation"
stack: ["n8n", "LLMs", "Slack", "Google Sheets", "Gmail", "Bash and PowerShell tests"]
what: "A production-ready n8n and Claude system for an education company. It collects every enquiry from the website and Facebook Lead Forms, understands Bangla, English and Banglish, scores the lead, writes a reply in Bangla and sends it to the right team through Slack, Google Sheets or Gmail."
why:
  - "Hundreds of enquiries can arrive in a single day. When a sales team reads them all by hand, hot leads go cold."
  - "Mixed-language messages break simple keyword rules."
  - "A real business system also has to survive API outages, spam, duplicates and people trying to trick the AI."
how:
  - "A 38-node **n8n** workflow checks a secret token on every request, validates the input, hides personal details and asks Claude for a strict JSON answer. If the format is wrong, it tries once more."
  - "Hot leads go to Slack and a sheet, warm leads get a Gmail draft, complaints go to support and spam is only logged."
  - "Three retries, a fallback path and a separate **error workflow** that alerts Slack mean no lead is ever lost."
  - "Names, emails and phone numbers never reach the AI. Messages are treated as data, not instructions, and duplicates are blocked for 10 minutes."
  - "Thresholds, model and prices sit in one settings node."
  - "**13 automated tests** cover it, and all of them pass on the live URL."
impact:
  - "Each enquiry costs about **$0.004** to triage, roughly **$35 a month** at 300 a day. Reading those by hand would take someone hours every day."
  - "Hot leads reach sales within seconds."
  - "Every run is logged with its token use and cost."
flow:
  steps:
    - { label: "Webhook + token", kind: "trigger" }
    - { label: "Validate and dedupe", kind: "logic" }
    - { label: "Mask personal data", kind: "data" }
    - { label: "Claude classifies", kind: "ai" }
    - { label: "Schema check + retry", kind: "logic" }
    - { label: "Route", kind: "logic" }
  routes:
    - { label: "Hot: Slack + Sheet", kind: "output" }
    - { label: "Warm: Gmail draft", kind: "output" }
    - { label: "Complaint: support", kind: "output" }
    - { label: "Spam: log only", kind: "data" }
    - { label: "API down: error alert", kind: "error" }
code:
  - label: "Send an enquiry"
    lang: "bash"
    content: |
      curl -X POST "$N8N_URL" \
        -H "Content-Type: application/json" \
        -H "X-Webhook-Token: $N8N_TOKEN" \
        -d '{"name":"Sabbir","phone":"01811111111","email":"s@example.com",
             "course_interest":"Web Dev",
             "message":"bhai course er fee koto, installment ase?"}'
  - label: "What Claude must return"
    lang: "json"
    content: |
      {
        "intent": "price | schedule | job_placement | complaint | spam | other",
        "lead_score": "1 to 10",
        "language": "bn | en | mixed",
        "summary": "one line",
        "suggested_reply": "in Bangla, max 80 words",
        "needs_human": "true | false"
      }
  - label: "Cost per enquiry"
    lang: "yaml"
    content: |
      formula: cost = input_tokens x PRICE_IN / 1M + output_tokens x PRICE_OUT / 1M

      measured_live_run:
        claude_calls: 8
        cost_per_call: $0.0017 to $0.0080
        average_per_enquiry: about $0.0039

      monthly_estimate:
        300_a_day: about $35
        500_a_day: about $59
        1000_a_day: about $117
images:
  - { src: "https://drive.google.com/thumbnail?id=1ajmqrTSQch876X6BJGEjYkVQ6bFEgsEP&sz=w1600", alt: "The main 38-node workflow, published" }
  - { src: "https://drive.google.com/thumbnail?id=1zipSTN9uyWFVqR3v56eRBerZoC64LTQy&sz=w1600", alt: "The separate error workflow that alerts Slack" }
  - { src: "https://drive.google.com/thumbnail?id=1EVkAiVmYHBsF3QUNzZqUwmp_7Ej2froc&sz=w1600", alt: "Thresholds and model settings in one Config node" }
  - { src: "https://drive.google.com/thumbnail?id=1fHB0vCQAe5bK8MBRi0sfEoQlA3TxFaf2&sz=w1600", alt: "The automated tests running against the live URL" }
  - { src: "https://drive.google.com/thumbnail?id=1Q1A4QZoDWMewgTy6g60N9AoYtH7WB8uE&sz=w1600", alt: "Complaints and failures escalated to Slack" }
  - { src: "https://drive.google.com/thumbnail?id=1GjQPYitH51INruABTOMHx0X6SgjNul18&sz=w1600", alt: "Every run logged with tokens and cost" }
video: "https://drive.google.com/file/d/11Co9PxObzKRZ9jGt1Q2EJsxa0y8SVWlb/preview"
evidence: ["2 workflow JSON files", "README", "Test table (13 of 13 pass)", "Fixing note and cost estimate", "18 screenshots", "Test scripts", "Demo video"]
---
