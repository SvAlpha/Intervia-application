# Intervia

**Turn a job description and your résumé into a week of interview practice.**

Intervia compares a PDF résumé and a short description of your experience with a job posting. It uses Google Gemini to generate a preparation report you can revisit as you practise.

## What you get

| Report section | What to do with it |
| --- | --- |
| Role match | Use the score out of 100 to spot how closely your experience fits the role. Treat it as an AI estimate, not a hiring prediction. |
| 10 technical questions | Answer each question aloud, then compare your reasoning with the suggested answer and see what the interviewer is testing. |
| 5 behavioural questions | Choose examples from your own experience and use the suggested answers to refine how you tell each story. |
| Skill gaps | Decide what to work on first using the low, medium and high priority labels. |
| 7-day plan | Follow a daily set of tasks tailored to the role. |

For example, a candidate applying for a full-stack role might mention an inventory project. A practice question could ask how to handle two customers trying to buy the last item at the same time. The candidate can explain their approach, then check whether they covered atomic updates and failure handling.

## Run locally

You’ll need Node.js with npm, a local MongoDB instance or MongoDB Atlas connection, and a Gemini API key.

### 1. Clone and install

Run these commands from the directory where you keep your projects. The repository root, backend and frontend each have a package manifest.

```sh
git clone https://github.com/SvAlpha/Intervia-application.git
cd Intervia-application
npm ci
npm --prefix backend ci
npm --prefix frontend ci
```

### 2. Configure the backend

Create `backend/.env` with the following values. Replace the two placeholders and use your Atlas connection string if MongoDB runs remotely.

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/intervia
JWT_SECRET_KEY=replace_with_a_random_secret
GEMINI_API_KEY=replace_with_your_gemini_api_key
```

Generate a random signing secret locally with this command and copy the output into `JWT_SECRET_KEY`.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Keep credentials in the backend environment. Never commit the populated `.env` file.

### 3. Start both services

Open two terminals at the repository root. Start MongoDB first if you’re running it locally.

**Terminal 1 · Express API**

```sh
npm --prefix backend run dev
```

**Terminal 2 · React app**

```sh
npm --prefix frontend run dev
```

Open [http://localhost:5173](http://localhost:5173). The API listens on port `3000` and allows credentialed requests from `http://localhost:5173`. If Vite chooses another port, free port `5173` and restart the frontend.

### 4. Generate your first report

1. Register or sign in.
2. Upload a PDF résumé with selectable text.
3. Enter a short self-description and paste the target job description. Both fields are required.
4. Generate the report, expand a question and review its suggested answer. Reopen the saved report from your history to check that it persisted.

> **Data handling** — The backend sends extracted résumé text, your self-description and the job description to Gemini. It stores these inputs and the generated report in MongoDB under your account. The AI service also logs the generated report. Use sample or redacted information when testing.

## How it works

The [React frontend](./frontend/src) uses Vite, React Router, Axios and Sass. The [Express API](./backend/src/app.js) handles authentication and report requests. Passwords are hashed with bcrypt, and authenticated requests use a JWT cookie.

The [report controller](./backend/src/controller/interview.controller.js) reads the PDF uploaded through Multer, extracts its text with pdf-parse and passes the three inputs to the [Gemini service](./backend/src/services/ai.service.js). The service requests structured JSON. If the primary model returns HTTP `429`, `500`, `503` or `504`, it tries a fallback model once. The controller saves the result through Mongoose and returns the report ID.

## API reference

All paths are relative to `http://localhost:3000`. Send the session cookie with authenticated requests.

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Create an account with `username`, `email` and `password` |
| POST | `/api/auth/login` | Sign in with `email` and `password` |
| GET | `/api/auth/getme` | Get the current user |
| GET | `/api/auth/logout` | Sign out |
| POST | `/api/interview` | Generate and save a report |
| GET | `/api/interview` | List the signed-in user’s reports |
| GET | `/api/interview/:reportId` | Retrieve one report |

Report creation expects `multipart/form-data` with a PDF file named `resume` and two text fields named `selfDescription` and `jobDescription`. A successful request returns HTTP `201` with `reportId` and `report`.

## Frontend checks

Run these from the repository root to lint the frontend and create a production build.

```sh
npm --prefix frontend run lint
npm --prefix frontend run build
```

---

Built by [Jayant Dhakad](https://github.com/SvAlpha).
