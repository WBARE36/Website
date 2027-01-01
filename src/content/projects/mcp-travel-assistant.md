---
title: "AI Travel Assistant with MCP"
tagline: "A trip planner that checks the real weather, hotels and prices before it answers."
order: 5
category: "ai-automation"
stack: ["n8n", "MCP server and client", "LLMs", "Open-Meteo", "SerpApi", "ExchangeRate-API"]
what: "An AI travel agent that plans trips with live data instead of old training knowledge. Ask it to \"Plan a 3-day trip to Cox's Bazar\" or \"What should I pack for Bandarban tomorrow?\" It first looks up the forecast, hotels, attractions, restaurants, transport and exchange rates, then gives advice that fits you."
why:
  - "A language model on its own has no idea about this weekend's weather, which hotels have rooms or today's exchange rate."
  - "Travel advice without current facts can sound confident and still be wrong."
  - "I wanted to learn the **Model Context Protocol (MCP)**, the open standard for giving AI agents live tools."
how:
  - "I built my own **MCP server** in n8n that turns three public APIs into seven travel tools. Open-Meteo finds the destination and its forecast, SerpApi searches hotels, attractions, restaurants and transport, and ExchangeRate-API gives currency rates."
  - "A chat agent running on an **LLM** connects through a single MCP Client node. It reads the tool list while it runs and calls only the tools a question needs."
  - "A memory node keeps your budget, hotel type, food and activity preferences, so you never have to repeat yourself."
  - "Real problems came up along the way. The OpenStreetMap API kept failing with HTTP 406 errors and timeouts, so I switched to SerpApi and asked for fewer results. Some tool parameters were not reaching the client, so I let the model fill them in directly."
impact:
  - "Every number in the answer comes from a real API call, not the model's memory."
  - "One conversation replaces a dozen browser tabs of trip research."
  - "Any other agent can plug into the same MCP server and reuse the travel tools."
flow:
  steps:
    - { label: "Chat message", kind: "trigger" }
    - { label: "Claude agent + memory", kind: "ai" }
    - { label: "MCP client", kind: "tool" }
    - { label: "My MCP server", kind: "tool" }
    - { label: "Travel plan", kind: "output" }
  routes:
    - { label: "Destination", kind: "tool" }
    - { label: "Weather", kind: "tool" }
    - { label: "Hotels", kind: "tool" }
    - { label: "Attractions", kind: "tool" }
    - { label: "Restaurants", kind: "tool" }
    - { label: "Transport", kind: "tool" }
    - { label: "Currency", kind: "tool" }
images:
  - { src: "https://drive.google.com/thumbnail?id=1wdY8KIQJVAtEYVrCHtbvQnNhOU26pDF0&sz=w1600", alt: "The MCP server with seven tools, and the chat agent that uses them" }
docs:
  - { label: "Chat transcript (PDF)", href: "https://drive.google.com/file/d/1JNpHMgytI7nmxsi10rdm3dqy7RAziEXW/view" }
evidence: ["Workflow diagram", "Exported workflow JSON", "Chat transcript", "Project explanation"]
---
