# LifeSync — AI Life & Study Organizer

A calm study and life organizer prototype for women students and mothers.

## Features
- Dashboard and daily priorities
- Smart Inbox with fictional university, clinic, and bank messages
- Task Manager with interactive task completion and task creation
- Daily Planner
- Study Resources
- Gemini-powered AI Assistant (requires a private server-side API key)
- Demo Agent and Data Flow walkthroughs
- Sick Child Scenario
- Human Approval demonstration

## Run locally
Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Demo and privacy
The demo profile is fictional: Ayesha Rahman, an online BSc Computer Science student and mother. All messages, tasks, institutions, and schedule details are illustrative. University, hospital, bank, email, and calendar sources remain fictional demo data. The AI Assistant uses the Gemini API when configured. The Gemini key must be stored as GEMINI_API_KEY in the Vercel project Environment Variables and must never be committed to GitHub or exposed in browser code.

## Build
```bash
npm run build
```


## Configure Gemini on Vercel

1. Create a Gemini API key in Google AI Studio: https://aistudio.google.com/apikey
2. In the Vercel project settings for this branch's deployment, add an Environment Variable named `GEMINI_API_KEY`.
3. Paste the key as its value. Do not add the key to source files, GitHub, screenshots, or chat messages.
4. Redeploy the branch after adding the variable.
5. Open AI Assistant and send a short test prompt.

The API route is `/api/chat`. It sends requests from the server to Gemini and returns only the generated text. The key is not sent to the browser. Gemini access and free quota depend on Google's current account, region, model availability, and usage limits. No paid plan is required by this code, but do not enable billing or upgrade if Google asks for payment.
