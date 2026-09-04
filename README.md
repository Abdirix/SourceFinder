# SourceFinder

> Find the news. Understand the story. Get it delivered.

SourceFinder is a Chrome extension that turns a simple news search into a personalized email briefing. Enter a topic and your email address, and SourceFinder retrieves relevant articles, generates concise AI-powered summaries, and delivers the results directly to your inbox.

## How It Works

```text
                    +------------------+
                    | Chrome Extension |
                    |    React / JSX   |
                    +--------+---------+
                             |
                      Search + Email
                             |
                             v
                    +------------------+
                    |    Flask API     |
                    |     Backend      |
                    +--------+---------+
                             |
                 +-----------+-----------+
                 |                       |
                 v                       v
          +--------------+       +--------------+
          |    GNews     |       |   Groq AI    |
          | Article Feed |       |  Summarizer  |
          +------+-------+       +------+-------+
                 |                      |
                 +----------+-----------+
                            |
                            v
                    +------------------+
                    |    Gmail SMTP    |
                    |  Email Delivery  |
                    +------------------+
```

1. Search for a news topic from the Chrome extension.
2. Retrieve up to 10 relevant articles through the GNews API.
3. Generate summaries using Groq AI.
4. Package the article titles, summaries, and source links.
5. Deliver the results to the specified email address.

## Features

- News Search — Search for current articles by topic.
- AI Summarization — Generate concise summaries of retrieved articles.
- Multi-Article Briefing — Receive multiple relevant articles in one email.
- Email Delivery — Send the generated briefing directly to an inbox.
- Chrome Extension — Lightweight React-based interface running directly in Chrome.
- Source Links — Every summary includes the original article URL for further reading.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, TSX |
| Backend | Python, Flask |
| News Data | GNews API |
| AI | Groq |
| Email | Python SMTP / Gmail |
| API Communication | REST / JSON |
| Browser Platform | Chrome Extension |

## Project Structure

```text
SourceFinder/
│
├── client/
│   ├── public/
│   │   └── ...
│   ├── src/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.tsx
│   │   └── ...
│   ├── package.json
│   └── README.md
│
├── flask-server/
│   ├── server.py
│   ├── news.py
│   ├── AI_portion.py
│   └── emailer.py
│
└── Summary
```

### Frontend

The `client` directory contains the React application used by the Chrome extension. The interface collects the user's search topic and email address before sending them to the Flask backend.

### Backend

The `flask-server` directory contains the Python services responsible for handling requests, retrieving articles, generating summaries, and sending emails.

- `server.py` — Flask API and request handling.
- `news.py` — Retrieves articles from GNews and coordinates the summarization workflow.
- `AI_portion.py` — Uses Groq to generate article summaries.
- `emailer.py` — Builds and sends the final email through Gmail SMTP.

## Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Abdirix/SourceFinder.git
cd SourceFinder
```

### 2. Configure API Credentials

The backend requires credentials for the external services used by SourceFinder.

Create a `.env` file inside `flask-server/`:

```env
api_key=YOUR_GROQ_API_KEY
newsAPIKey=YOUR_GNEWS_API_KEY
sender_email=YOUR_EMAIL
loginD=YOUR_EMAIL_PASSWORD_OR_APP_PASSWORD
```

Never commit your `.env` file or API credentials to GitHub.

### 3. Install Backend Dependencies

From the `flask-server` directory:

```bash
pip install flask flask-cors groq python-dotenv
```

### 4. Start the Flask Server

```bash
python server.py
```

The Flask application exposes an endpoint that accepts the search topic and destination email as JSON and starts the article retrieval and email workflow.

### 5. Install and Run the React Client

From the `client` directory:

```bash
npm install
npm start
```

## Chrome Extension

SourceFinder is designed to run as a Chrome extension.

After building the React client:

```bash
npm run build
```

Then:

1. Open Chrome and navigate to `chrome://extensions`.
2. Enable **Developer mode**.
3. Select **Load unpacked**.
4. Select the generated `client/build` directory.
5. Open the SourceFinder extension.

## Example Workflow

Suppose you search for:

```text
semiconductors
```

SourceFinder sends the request to the Flask backend.

```text
"semiconductors"
       |
       v
   GNews API
       |
       v
 Up to 10 articles
       |
       v
    Groq AI
       |
       v
AI-generated summaries
       |
       v
   Gmail SMTP
       |
       v
   Your inbox
```

The resulting email contains each article's title, AI-generated summary, and original source link.

## Environment Variables

| Variable | Purpose |
|---|---|
| `api_key` | Groq API authentication |
| `newsAPIKey` | GNews API authentication |
| `sender_email` | Email account used to send results |
| `loginD` | SMTP authentication credential |

Keep these values private and store them in environment variables.

## Architecture

SourceFinder separates responsibilities across three major components.

### Client

The React client provides the user interface and collects the search parameters.

### API Layer

Flask receives the request and coordinates the workflow between the frontend and backend services.

### Processing Pipeline

The backend retrieves articles, sends them through the AI summarization component, and passes the resulting summaries to the email service.

This separation keeps the browser-facing interface independent from the external service integrations.

## Current Limitations

- Search queries are currently normalized before being sent to GNews.
- The application currently requests a maximum of 10 articles per search.
- AI summarization depends on the availability of the Groq service.
- News retrieval depends on the GNews API.
- Email delivery requires valid SMTP credentials.
- The project currently requires manual loading as an unpacked Chrome extension.

## Future Improvements

- Support for multi-word and advanced search queries
- Additional news sources
- User-configurable article limits
- HTML-formatted email briefings
- Scheduled news digests
- Improved error handling and validation
- Secure production deployment of the Flask API
- Automated Chrome extension packaging
- Persistent user preferences
- Configurable AI summarization styles

## Why I Built This

SourceFinder started from a simple problem: keeping up with the news often means opening multiple articles just to understand the important points.

The project explores how APIs, AI, web applications, and automation can be combined into a single workflow that reduces the effort required to stay informed.

Rather than replacing the original sources, SourceFinder acts as a first-pass information layer:

**Find → Summarize → Deliver → Read the Source**

## Author

**Abdirix**

Built with React, TypeScript, Flask, Python, Groq AI, GNews, and SMTP.
