# AI Search (Angular)

Type a topic and get 5 related results with pictures, approximate price, location, pros, cons and search links.

**Stack:** Angular (standalone components, signals), TypeScript, Bootstrap, OpenAI API, Wikipedia API, Docker

## Run (Windows, macOS, Linux)
1. Install and start Docker Desktop.
2. Copy `.env.example` to `.env` and add your OpenAI API key (API usage is paid).
3. Run `docker compose up --build`
4. Open http://localhost:4200

After changing the key, run the command again.

## Security note
There is no backend yet, so the API key is visible in the browser. **Run locally only and do not deploy.**

## Next steps
- Add a Node.js backend to keep the key secret
- Add tests
