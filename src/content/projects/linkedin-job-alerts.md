---
title: "LinkedIn Job Alert Automation"
tagline: "Fresh LinkedIn job listings land in a Google Sheet, with no copy and paste."
order: 4
category: "ai-automation"
stack: ["n8n", "Apify API", "Google Sheets", "Google Gemini"]
what: "A recruitment automation that collects the newest LinkedIn job posts for any role and location and saves them in Google Sheets. A recruiter sends one request, such as \"Python Developer, Remote, 20 jobs\", and gets back a sheet ready to share, plus a short AI summary of who is hiring and where."
why:
  - "Recruiters often search LinkedIn by hand every morning, copy listings into a spreadsheet and send them to candidates."
  - "It is slow and repetitive, and new posts slip through."
  - "Scraping runs in the background and can fail, so a real solution has to wait patiently and handle errors."
how:
  - "A webhook in **n8n** takes the job title, location and number of jobs."
  - "**HTTP Request** nodes talk to the **Apify API** directly, which gives full control over every step. One starts the LinkedIn Jobs Scraper. A wait, check and switch loop then keeps asking for its status until the run is done, and a final request downloads the results."
  - "Code nodes turn the raw data into clean rows: job title, company, location, posting time, job link and company link."
  - "Rows are added or updated in Google Sheets, so the same job never appears twice."
  - "A failed run takes its own path and returns a clear message instead of failing silently."
  - "As a bonus, **Google Gemini** reads the results and writes two or three sentences on the top hiring companies, locations and trends."
impact:
  - "A daily manual search becomes a single request."
  - "Candidates get fresher job lists, sooner."
  - "The AI summary turns a plain list into market insight a recruiter can share with clients."
flow:
  steps:
    - { label: "Webhook request", kind: "trigger" }
    - { label: "Start Apify run", kind: "tool" }
    - { label: "Wait and check", kind: "logic" }
    - { label: "Fetch results", kind: "tool" }
    - { label: "Clean rows", kind: "data" }
    - { label: "Google Sheets", kind: "output" }
    - { label: "Gemini summary", kind: "ai" }
  routes:
    - { label: "Failed run message", kind: "error" }
code:
  - label: "Request body"
    lang: "json"
    content: |
      {
        "jobTitle": "Python Developer",
        "location": "Remote",
        "limit": 20
      }
  - label: "Trigger from PowerShell"
    lang: "powershell"
    content: |
      Invoke-RestMethod -Method Post `
        -Uri "https://<your-n8n-host>/webhook/linkedin-jobs" `
        -ContentType "application/json" `
        -Body '{"jobTitle":"Python Developer","location":"Remote","limit":20}' `
        -TimeoutSec 600
images:
  - { src: "https://drive.google.com/thumbnail?id=1gORAiwaX52wqZRY-khqEG3xCVJwd_Zkc&sz=w1600", alt: "Start the scraper, poll until done, save to Sheets, summarise with Gemini" }
evidence: ["Workflow screenshot", "Exported workflow JSON", "Google Sheet output", "Trigger command"]
---
