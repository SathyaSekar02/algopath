# AlgoPath

AlgoPath is a DSA learning and practice prototype built with React, Vite, Monaco Editor and a small Node.js authentication API.

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- VS Code (recommended)

## Install
Open the `algopath` folder in VS Code and run:

```bash
npm install
```

## Start the full project
Run both the React app and the API server with:

```bash
npm run dev:all
```

Vite normally opens at http://localhost:5173. The API runs at http://localhost:4000. You can also run them separately in two terminals using `npm run dev` and `npm run server`.

## Features
- Dashboard, DSA roadmap and problem library
- Monaco editor starter templates for Java, C, C++ and Python 3
- Reset explicitly updates both React state and the Monaco editor instance to restore the selected problem's original template
- Run code with Judge0 CPU, wall-time, memory and output-file limits
- Submit checks the configured public sample examples; only passing all configured examples marks a problem as accepted
- Progress, attempts and bookmarks are separated by signed-in email in the current browser
- Functional global problem search with direct problem navigation
- Notifications panel showing recent attempts, accepted problems and bookmarks
- Sign in and Create account modal; pages remain browsable without signing in
- Passwords are hashed on the Node.js API using bcryptjs; sessions use signed JWTs
- Bubble Sort, Selection Sort, Linear Search and Binary Search visualizers

## Authentication notes
The login/register API runs locally and stores account records in `server/data/users.json`. Passwords are stored as bcrypt hashes, not plain text. This is suitable for a local academic demonstration, not production deployment. Before public deployment, set a strong `JWT_SECRET`, use HTTPS, add rate limiting, validate deployment origins, and use a managed database.

The current progress tracker is local to the browser and is scoped by signed-in email. It is not cloud-synchronised between devices.

## Judge0 notes
The workspace uses the public Judge0 CE endpoint by default. Public service availability, CORS, quotas and policies can change. The runner requests CPU, wall-time, memory, stack and file-size limits, polls for up to 30 seconds, and truncates returned output in the browser. Infinite loops should time out and excessive output should be stopped by Judge0 limits; exact enforcement depends on the public Judge0 host configuration. The public endpoint may still be unavailable or queue submissions.

Optional `.env.local` for Vite:
```env
VITE_JUDGE0_URL=https://ce.judge0.com
```
Do not put private API keys in `VITE_` variables because they are exposed to the browser.

## Important judging limitation
The starter code is intentionally a function template with an empty program entry point. Complete the function and add the required input handling/driver code before running it. Submit currently checks the visible sample examples only; it does not use hidden test cases and must not be presented as full LeetCode-style judging.
