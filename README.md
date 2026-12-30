# Company search
Search 600 made-up companies by name, old name or company number, with typo tolerance and state/status filters.

- `search.js`: matching and ranking (no DOM)
- `app.js`: page state and rendering
- `test.js`: checks every record (`node test.js`)

Run locally: `python3 -m http.server`, then open http://localhost:8000

Static files only: 600 rows are searched in the browser, so there is no backend. Built with AI help; chats are in `ai-chats/`.
