# Screening Desk (NVIDIA NIM version)

AI-assisted candidate screening with a resume/JD matcher and a Big Five + EI
psychometric assessment. Uses NVIDIA NIM (Llama 3.1 70B) instead of Anthropic
for the AI calls.

## Get it live in 10 minutes — no terminal needed

1. github.com → new repo → drag this whole folder in via "uploading an existing file" → commit
2. vercel.com → sign in with GitHub → Add New Project → import your repo
3. Before deploying, open "Environment Variables" and add:
   `NVIDIA_API_KEY` = your key from build.nvidia.com
4. Click Deploy

## If you'd rather run it on your own computer

Requires Node.js (nodejs.org, install LTS first).
```
npm install
npm run dev
```
Open http://localhost:3000

## About the NVIDIA key

Your key comes from build.nvidia.com (NIM — NVIDIA Inference Microservices).
"Prototype" keys are free/testing keys with rate limits — fine for building
and demoing, not meant for high production volume. The model in use is
`meta/llama-3.1-70b-instruct`, set in `lib/ai-client.js` — swap it there if
you want to try a different model from NVIDIA's catalog.

## Next steps once it's live

- Connect Supabase (schema.sql included) so candidate data actually saves
- Add a consent screen before the assessment (do this before any real candidate uses it)
- Pilot it on your own internship's recruiting funnel
