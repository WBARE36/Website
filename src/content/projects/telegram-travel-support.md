---
title: "Telegram Travel Support Agent"
tagline: "A polite, rule-following support agent that answers travel questions in Telegram, day or night."
order: 1
featured: true
category: "ai-automation"
stack: ["n8n", "Telegram Bot API", "LLMs", "Prompt engineering"]
what: "Travel customers ask the same things again and again. Do I need a visa? How much is the Thailand package? Are you open on Friday? I built a Telegram bot that answers these questions for a travel agency the way a trained support executive would. It replies in English or Bangla, depending on how the customer writes."
why:
  - "Customers send messages at all hours, but the office opens at 9 AM."
  - "Staff spend a big part of the day typing the same replies."
  - "A careless bot is risky here. One made-up visa rule or wrong price can lose a customer for good."
how:
  - "The workflow runs in **n8n**. A Telegram trigger passes each message to an AI agent running on an open-source LLM, and the reply goes straight back to the chat."
  - "There is no database, no memory and no outside tool. Every behaviour comes from one carefully written system prompt."
  - "That prompt sets firm rules. The bot never invents prices, policies or visa requirements, and it points people to official embassy sources."
  - "When details are missing, it asks for them: nationality, travel dates, number of travellers or budget."
  - "It stays on topic and gently steers unrelated questions back to travel. It also never pretends to remember a past chat or confirm a booking."
impact:
  - "Someone who writes at 2 AM gets a useful answer straight away instead of waiting until morning."
  - "Staff can skip the repeat questions and focus on real bookings."
  - "The rules protect the agency's name. When the bot is unsure, it hands over to a person instead of guessing."
  - "Any small business that answers the same questions every day could use the same setup."
flow:
  steps:
    - { label: "Telegram message", kind: "trigger" }
    - { label: "AI support agent", kind: "ai" }
    - { label: "LLM", kind: "ai" }
    - { label: "Reply in Telegram", kind: "output" }
code:
  - label: "System prompt (excerpt)"
    lang: "markdown"
    content: |
      You are the professional Telegram customer support assistant for Travel Agency.
      Be polite, helpful, and customer-friendly.

      1. Respond in English or Bangla, matching the customer's language.
      3. Never invent prices, policies, package details, availability, or visa requirements.
         Direct customers to official embassy or immigration sources for current visa rules.
      4. Ask relevant follow-up questions when details are missing, such as nationality,
         destination, travel dates, traveler count, or budget.
      5. You have no memory or live access. Never claim to remember messages, check
         availability, confirm bookings, or guarantee visa approval.
      6. Politely decline unrelated requests and redirect to travel services.
images:
  - { src: "https://drive.google.com/thumbnail?id=1b5s7E9ArPeENBB705FFlI6Wy-W8NNxMa&sz=w1600", alt: "The workflow in n8n: Telegram trigger, AI agent and reply" }
video: "https://drive.google.com/file/d/18cXJmCy_FY2zZQ2ybBL39fxTgUGNUrKv/preview"
evidence: ["Workflow screenshot", "Exported workflow JSON", "Telegram test video"]
---
