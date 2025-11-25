# AI Classroom Assistant

A research UI for bridging learning gaps for absent students using AI summarization and NLP.

## Setup Instructions

### 1. Get Your Google Gemini API Key
1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"** in a new project
4. Copy the generated API key

### 2. Configure Your API Key

**Option A: Using Environment Variable (Recommended)**
1. Open `.env` file in the project root
2. Replace `your-api-key-here` with your actual API key:
   ```
   GOOGLE_API_KEY=sk-1234567890abcdefghij...
   ```
3. Save the file

**Option B: Direct Inline (Quick Testing)**
1. Open `index.html`
2. Find the line: `const API_KEY = "";`
3. Replace with: `const API_KEY = "your-api-key-here";`

### 3. Run the Project

**Using Node.js Server (Recommended):**
```powershell
npm install
npm start
```
Then open `http://localhost:3000` in your browser.

**Using Live Server (VS Code Extension):**
1. Install the "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

**Direct Browser (Quick Test):**
- Simply open `index.html` in your browser (with API key directly in code)

## Features
- 🎤 Voice recording with Web Speech API
- 📝 Transcript analysis using Google Gemini
- 🎯 Automatic key concepts extraction (NLP)
- 📊 Student-friendly summarization
- 🎨 Responsive UI with Tailwind CSS
- 🔐 Secure API key handling via environment variables

## Troubleshooting

**Error: "Access Denied (403 Forbidden)"**
- Check that your API key is correctly set in `.env` or in the HTML
- Verify the API key is active on Google Cloud Console
- Ensure the Gemini API is enabled

**Error: "Recording Not Supported"**
- Your browser doesn't support Web Speech API
- Use Chrome, Edge, or Safari for best results

## Security Note
- Never commit `.env` file to version control
- The `.gitignore` file should exclude `.env`
- Always use environment variables for sensitive keys in production
