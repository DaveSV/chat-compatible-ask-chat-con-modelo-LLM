# Local AI Chat + Next.js

This is a private AI chat application powered by local models (like Google Gemma) via ML Studio / LM Studio.

## Requirements

- **Node.js**: `v22.13.1`
- **npm**: `11.12.1`

## Setup

1. Make sure you have [LM Studio](https://lmstudio.ai/) or [ML Studio](https://mlresearch.ai/) running locally.
2. Load a model (e.g., `google/gemma-3-1b`).
3. Ensure the local server is running (usually on port 1234).
4. Configure your `.env.local`:

```env
AI_BASE_URL=http://your-ip:1234/v1
AI_MODEL=google/gemma-3-1b
TOGETHER_API_KEY=not-needed
```

## Running locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to start chatting privately.
