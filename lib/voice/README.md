# lib/voice — Voice provider abstraction (Phase 05)

Placeholder only. No voice implementation exists yet in Phase 02.

- MVP voice is **turn-based browser speech**: the browser's
  Speech-to-Text (speech recognition) and Text-to-Speech (speech
  synthesis) where supported, with a text-chat fallback.
- **Real-time streaming voice is a future feature**, not part of the MVP.
- `types.ts` in this folder defines the `VoiceProvider` interface that a
  future provider must implement. The interface is deliberately small so
  a streaming provider can be added later without redesigning the app
  (see PRD v1.5.2, Voice Architecture).
- Microphone permission handling and the text fallback are Phase 05 work.
- No audio is recorded or uploaded by this placeholder.
