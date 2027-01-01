---
title: "YouTube Automation Agent"
tagline: "From idea to uploaded video: script, images, voice-over and publishing, all automated."
order: 10
category: "ai-automation"
stack: ["n8n", "OpenAI", "Google Drive", "Kling", "fal.ai", "YouTube Data API"]
what: "A complete YouTube content pipeline built in n8n. It comes up with a video idea, writes the script, splits it into scenes, creates images and an AI voice-over, puts the video together and uploads it to YouTube. Every file is stored in Google Drive along the way."
why:
  - "Faceless YouTube channels are a real business, but making each video by hand takes hours of writing, design, voice work and editing."
  - "Creators and agencies need a system that lets them publish regularly across several channels."
  - "I wanted one project that brings together APIs, AI models, file handling and background jobs."
how:
  - "**Part 1** turns an idea into a script, cuts it into 6-second scenes, writes image prompts, creates 5 AI images and records an OpenAI voice-over. All of it is saved and shared in Google Drive."
  - "**Part 2** starts from a webhook. It checks the video status in a loop, downloads the audio, merges it with the video and uploads the result to YouTube."
  - "I used OpenAI text-to-speech instead of ElevenLabs, along with newer OpenAI models."
  - "The paid video services (Kling and fal.ai) ran on sample data, and the README says so openly."
  - "The YouTube upload itself ran for real. A Chattogram video with an AI voice-over went up as a private video."
impact:
  - "Hours of production work shrink to a mostly hands-off pipeline."
  - "One person can run several channels on a steady schedule."
  - "Because the two parts are separate, swapping a model or adding a channel is easy."
flow:
  steps:
    - { label: "Video idea", kind: "trigger" }
    - { label: "Script", kind: "ai" }
    - { label: "6-second scenes", kind: "data" }
    - { label: "AI images", kind: "ai" }
    - { label: "Voice-over", kind: "ai" }
    - { label: "Google Drive", kind: "data" }
    - { label: "Merge video + audio", kind: "tool" }
    - { label: "YouTube upload", kind: "output" }
evidence: ["2 workflow JSON files", "Execution screenshots", "YouTube upload proof", "Time-lapse of the runs", "README"]
---
