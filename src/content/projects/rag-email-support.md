---
title: "RAG Email Support Agent"
tagline: "Email replies based on the company's own FAQ, checked by a person before they go out."
order: 6
category: "ai-automation"
stack: ["n8n", "Gmail API", "OpenAI", "Pinecone", "Google Drive", "Google Sheets"]
what: "An AI support system for an online store. It reads incoming emails, finds the right answer in the company's FAQ and writes a reply. A person approves each reply with one click, and it is then sent in the customer's original email thread."
why:
  - "Support inboxes fill up with the same questions about refunds, shipping and returns."
  - "A plain chatbot guesses. It might promise a refund period the company never offered."
  - "Businesses want the speed of AI without losing control of what goes out under their name."
how:
  - "It uses **Retrieval-Augmented Generation (RAG)**, built in **n8n**."
  - "First, the FAQ PDF from Google Drive is cut into 500-character pieces. OpenAI turns each piece into numbers that capture its meaning, and **Pinecone** stores them."
  - "When an email arrives, the workflow skips auto-replies, strips quoted text and signatures, and hides any card numbers."
  - "The AI agent (`gpt-4o-mini`) pulls the four most relevant FAQ pieces and answers using only those."
  - "The draft goes to a reviewer with Approve and Disapprove buttons, and the workflow waits. Approved replies go out in the same thread. Rejected ones get a Needs-Human label."
  - "Every email, reply and decision is logged in Google Sheets."
impact:
  - "Customers get accurate answers in minutes instead of hours."
  - "Support staff check a ready draft instead of writing from scratch."
  - "No invented policies, and payment details never reach the AI."
  - "Update the FAQ and the agent knows the new answer at once, with no retraining."
flow:
  steps:
    - { label: "New email", kind: "trigger" }
    - { label: "Skip junk", kind: "logic" }
    - { label: "Clean and mask", kind: "data" }
    - { label: "AI agent", kind: "ai" }
    - { label: "Pinecone search", kind: "tool" }
    - { label: "Human approval", kind: "logic" }
    - { label: "Reply in thread", kind: "output" }
  routes:
    - { label: "Needs-Human label", kind: "error" }
    - { label: "Log to Sheets", kind: "data" }
code:
  - label: "Agent instructions"
    lang: "markdown"
    content: |
      You are a friendly customer support agent for ShopEase.
      ALWAYS search the knowledge_base tool before answering.
      Answer ONLY using information returned by the knowledge_base tool.
      If the answer is not in the knowledge base, say you are forwarding
      the question to a specialist who will reply within 24 hours.
      Never invent prices, dates, policies or promises.
      Greet the customer by first name. Keep the reply under 150 words.
  - label: "Retrieval settings"
    lang: "yaml"
    content: |
      chunk_size: 500          # characters
      chunk_overlap: 50
      embeddings: text-embedding-3-small   # 1,536 dimensions
      vector_store: Pinecone               # cosine similarity
      results_per_query: 4
      model: gpt-4o-mini
      temperature: 0.2
images:
  - { src: "https://drive.google.com/thumbnail?id=1Q4NKU6SRPP5JG-sVSYZIxGIK9g1H6HZn&sz=w1600", alt: "Top: FAQ ingestion into Pinecone. Bottom: the live email flow with approval" }
video: "https://drive.google.com/file/d/1gnCvYWsa4r3LI26Kv9eRFWdMXPUtUtCg/preview"
docs:
  - { label: "Design document", href: "https://drive.google.com/file/d/1Rq7w-qBu3qWgjhmNANjS9ixWcBckSlOw/view" }
evidence: ["System workflow diagram", "Exported workflow JSON", "4-page design document", "Demo video"]
---
