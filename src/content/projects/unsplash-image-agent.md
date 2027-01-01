---
title: "Unsplash Image Agent"
tagline: "Send one word, get three high-quality photos back in under a second."
order: 2
category: "ai-automation"
stack: ["n8n Cloud", "Webhooks", "REST API", "Unsplash API"]
what: "This is a tiny image search service built without a backend. You call one web address with a keyword, for example `?q=coffee`, and it returns three full-resolution Unsplash photo links as clean JSON. A website, an app or another automation can use the result right away."
why:
  - "Bloggers, marketers and developers need good images all the time."
  - "Opening a stock-photo site, searching, copying links and pasting them somewhere else breaks your focus every single time."
  - "I also wanted a solid grip on the two things almost every automation depends on: **webhooks** and **REST APIs**."
how:
  - "The workflow lives on **n8n Cloud** and has just four steps."
  - "A webhook reads the keyword from the address."
  - "An HTTP Request node asks the Unsplash search API for three results, with the API key sent in the header."
  - "A Set node keeps only what matters with one expression, `results.map(r => r.urls.full)`, and throws the rest away."
  - "The last node sends `{ \"images\": [url1, url2, url3] }` back to whoever asked."
  - "I tested it on the live production address, not just inside the editor."
impact:
  - "A two-minute manual search becomes an instant API call."
  - "Other tools can now pull images in on their own, such as a blog writer, a social-media scheduler or a slide builder."
  - "The design is easy to trust: one input, one predictable output and nothing extra."
  - "This webhook-plus-API pattern became the base for every bigger agent in this portfolio."
flow:
  steps:
    - { label: "Webhook ?q=coffee", kind: "trigger" }
    - { label: "Unsplash search API", kind: "tool" }
    - { label: "Keep image links", kind: "data" }
    - { label: "JSON response", kind: "output" }
code:
  - label: "Request"
    lang: "http"
    content: |
      GET /webhook/<your-webhook-id>?q=coffee
  - label: "Set node"
    lang: "js"
    content: |
      images = {{ $json.results.map(r => r.urls.full) }}
  - label: "Response"
    lang: "json"
    content: |
      {
        "images": [
          "url1",
          "url2",
          "url3"
        ]
      }
images:
  - { src: "https://drive.google.com/thumbnail?id=1nYEt486CTho2knOrKUxG_2VxuqTQeGu9&sz=w1600", alt: "Webhook, Unsplash request, field mapping and response" }
evidence: ["Workflow screenshot", "Exported workflow JSON", "Live test URL and JSON output"]
---
