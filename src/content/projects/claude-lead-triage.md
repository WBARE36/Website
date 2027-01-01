---
title: "Real Estate Lead Triage with Claude"
tagline: "Type \"triage today's leads\" and Claude ranks them and drafts the follow-ups."
order: 8
category: "ai-automation"
stack: ["Claude", "Connectors", "Custom Skills", "Google Sheets"]
what: "A lead sorting assistant for a real estate agent, built inside Claude with a Google Drive connector and a custom skill. One sentence, \"triage today's leads\", makes Claude read the live lead sheet, rank every new lead as High, Medium or Low and write follow-up messages for the hottest ones, ready to send."
why:
  - "Agents lose their mornings scrolling through spreadsheets to decide whom to call."
  - "Real lead data is messy: missing budgets, no phone number, or a budget typed as \"$475k\"."
  - "An AI that makes up a client or a number is worse than no AI at all."
how:
  - "Claude reads Google Sheets through the **Google Drive connector**."
  - "A **custom skill** called `lead-triage` holds the agency's 7 listings ($295k to $825k) and the scoring rules."
  - "A lead is High when the budget fits the inventory and the lead came from a referral or a hot-listing enquiry. It is Medium when the budget fits but the lead is cold or came from an ad. Missing details or no match make it Low."
  - "The budget fits when a listing of the right property type costs 70% to 105% of it. Ties go to the most urgent lead, then the oldest."
  - "I tested it on a deliberately messy sheet of 16 leads. Claude pulled the real rows, made nothing up and pointed out the data problems on its own."
impact:
  - "14 new leads sorted in seconds, with follow-ups ready for the 5 best ones."
  - "The agent starts each day knowing exactly whom to call first."
  - "The rules live in the skill, so the triage works the same way every day, for anyone on the team."
flow:
  steps:
    - { label: "\"triage today's leads\"", kind: "trigger" }
    - { label: "lead-triage skill", kind: "ai" }
    - { label: "Read sheet via connector", kind: "tool" }
    - { label: "Score and sort", kind: "logic" }
    - { label: "Follow-ups for High", kind: "output" }
code:
  - label: "Scoring rules"
    lang: "yaml"
    content: |
      priority:
        High: budget matches inventory AND source is Referral or Hot Listing Inquiry
        Medium: budget matches inventory AND source is Cold Lead or an ad (Facebook Ad, Google Ad, Zillow)
        Low: budget does not match inventory OR information is incomplete

      budget_matches: a listing of the lead's property type costs 70% to 105% of the budget
      sort_order: [High, Medium, Low]
      tie_break: [timeline urgency, oldest first]
video: "https://drive.google.com/file/d/1P15SfzLzOBwSDeMUn1Er9dHv9ekBifYT/preview"
docs:
  - { label: "Full write-up with screenshots", href: "https://drive.google.com/file/d/1VHv5o0jnETEw0Dm8WeBsNEamk1cFGEyx/view" }
evidence: ["10-page write-up with screenshots", "Screen recording"]
---
