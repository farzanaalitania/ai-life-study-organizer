# LifeSync — AI Life & Study Organizer

LifeSync is an education-focused prototype that helps an online student balance academic work and family responsibilities. It brings tasks, messages, study resources, and schedule planning into one interface, with an agent-assisted workflow for identifying scheduling conflicts and proposing an alternative.

**Demo:** https://ai-life-study-organizer.vercel.app/  
**Repository:** https://github.com/farzanaalitania/ai-life-study-organizer

## The user and problem

The demonstration persona is **Ayesha Rahman**, a fictional online Computer Science student and mother. She needs to manage university deadlines, study sessions, and family commitments. When two commitments overlap, it can be difficult to decide what to move and find another suitable study time.

LifeSync helps Ayesha review her responsibilities, identify a conflict, consider an alternative, and decide whether to approve the proposed change.

## Main features

- **Dashboard:** overview of priorities and upcoming activities.
- **Smart Inbox:** example university, clinic, and bank notifications.
- **Task Manager:** review and manage academic and personal tasks.
- **Daily Planner:** view scheduled study and personal commitments.
- **Study Resources:** access learning guides in the prototype.
- **AI Assistant:** ask for help with planning and task review. A local fallback is available when the Gemini service is unavailable.
- **Demo Agent and Data Flow:** inspect the agent's decision process.
- **Sick Child Scenario:** demonstrate how an unexpected family responsibility can affect a study plan.
- **Human Approval:** review and approve or reject a proposed schedule change.
- **Edge Case Lab:** test schedule conflicts and an empty search result.
- **Activity Log:** review actions recorded during the app session.

## Agent workflow

The scheduling demonstration makes its steps visible:

1. **Plan:** select a relevant project-local tool.
2. **Act:** inspect planner entries, detect an overlap, or search for an available study slot.
3. **Observe:** review the tool result.
4. **Hand off when needed:** if no suitable slot is found, do not invent a time; ask the user to decide what to change.
5. **Human approval:** a proposed schedule change is not applied until the user approves it.

The project-local scheduling tools include:

- `read_planner_events` — read planner entries.
- `detect_schedule_overlap` — check for overlapping commitments.
- `find_available_study_slot` — search for a possible alternative.

Tool selection is implemented through the application's agent workflow and scheduling logic. The demonstration should not be interpreted as a fully autonomous agent with access to external calendars. Approved changes update the LifeSync planner only.

## Test cases and expected results

These are demonstration test cases that can be run from the app. The empty-result case uses synthetic test data.

| Test | Steps | Expected result |
|---|---|---|
| Schedule conflict | Load the judge demo conflict in Daily Planner, then run the conflict test in Edge Case Lab. | The overlapping study and family commitments are identified. |
| Alternative study time | Run the conflict workflow. | The app searches for and displays an available alternative when one exists. |
| Approve a change | Approve the proposed alternative. | The study entry moves in the in-app Daily Planner. |
| Reject a change | Reject the proposed alternative. | The original planner entry remains unchanged. |
| Empty search result | Run the empty-result recovery test. | The synthetic schedule has no available one-hour slot; the agent reports the empty result and hands the decision back to the user without changing the real planner. |

These are functional demonstration checks, not a claim of an independently audited or automated test suite. Record the actual result and capture screenshots or a short video when running them for judging.

## Run locally

### Requirements

- Node.js 20 or newer
- npm

### Install and start

```bash
git clone https://github.com/farzanaalitania/ai-life-study-organizer.git
cd ai-life-study-organizer
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

### Create a production build

```bash
npm run build
```

To preview the built frontend locally:

```bash
npm run preview
```

## Deployment and optional AI configuration

The project is configured for deployment on Vercel. Connect the GitHub repository to a Vercel project and deploy the `main` branch.

The Gemini-backed API route reads its key from the server-side environment variable `GEMINI_API_KEY`. Add this variable in the Vercel project settings if you want to enable the Gemini-backed response path. **Do not put the key in frontend code, commit it to Git, or share it in screenshots.** If the key is not configured or the provider is unavailable, the API route is designed to return a limited local fallback response.

The frontend can be run with Vite using the steps above. The serverless API route is intended for the Vercel deployment environment; running the frontend with Vite alone does not emulate Vercel serverless functions.

## Security and privacy

An earlier ArgosX scan identified that the public `/api/public-newsletters` endpoint returned newsletter fields that the public interface did not need, including sender, snippet, and subject information.

**Remediation in the repository:** that endpoint has since been retired. It now returns HTTP 410 with a retirement message and does not return newsletter records. The Gemini API route also applies request-origin checks, POST-only handling, request-size limits, message validation, and a per-IP request limit. The Gemini key is read server-side from an environment variable.

Run a fresh ArgosX scan against the deployed version after remediation and review the new result. Do not treat the historical finding as verified resolved until the follow-up scan confirms the endpoint no longer exposes the records.

Privacy notes:

- Ayesha and the institutions in the demo are fictional; the inbox messages and schedule details are sample content.
- Some integrations and scenarios are simulated. This prototype does not connect to a real university, hospital, bank, Gmail account, or external calendar.
- The schedule approval workflow changes the in-app planner, not a real external calendar.
- Do not enter real student records, private messages, health information, passwords, or other sensitive data into the demo.

## Project limitations

- This is a demonstration prototype, not a production student information or healthcare system.
- Sample messages and some scenario data are illustrative.
- Agent scheduling actions are limited to the project-local planner and require user approval.
- The app does not guarantee that a suggested time is suitable for every user's real-world commitments; the user must review it.

## License

No open-source license is currently specified for this repository. Contact the repository owner before reusing or redistributing the project.
