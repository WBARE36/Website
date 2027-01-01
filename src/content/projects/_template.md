---
# Copy this file, rename it without the "_" (for example my-new-agent.md) and fill it in.
# The file name becomes the page address: /projects/my-new-agent
title: "Project name"
tagline: "One short line that makes people want to click."
order: 11
featured: false
category: "ai-automation"   # ai-automation, ai-ml or research (see src/config.ts)
stack: ["Tool one", "Tool two"]
what: "Two or three sentences on what it is and who it is for."
why:
  - "The problem it solves."
how:
  - "How it works. Wrap a tool name in **double stars** to make it bold, or `backticks` for code."
impact:
  - "What it saves or makes possible."
flow:
  steps:   # kinds: trigger, ai, tool, logic, data, output, error
    - { label: "Start", kind: "trigger" }
    - { label: "Finish", kind: "output" }
  routes: []
code: []
# Put screenshots in public/projects/<file-name>/ and list them here:
images: []
#  - { src: "projects/my-new-agent/workflow.png", alt: "The full workflow in n8n" }
evidence: []
---
