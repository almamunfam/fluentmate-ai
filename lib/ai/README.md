# lib/ai — AI integration (Phase 05)

Placeholder only. No Gemini integration exists yet in Phase 02.

- Gemini integration is planned for **Phase 05** (see PRD v1.5.2).
- The Gemini API key must be **server-only**, read from the
  `GEMINI_API_KEY` environment variable in server code only.
- Never call the Gemini API from browser/client code.
- Never commit a real API key. See `.env.example` for placeholders.
- `types.ts` in this folder defines the intended request/response shapes
  only; there is no AI logic here yet.
