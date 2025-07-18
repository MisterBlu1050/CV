# Copilot Instructions for AI-Powered Resume Enhancer

## Project Overview
- This is a Vite/React TypeScript app for enhancing resumes using AI (Gemini API).
- Main UI logic is in `App.tsx` and `components/` (notably `Resume.tsx`, `JobMatcher.tsx`, `Icons.tsx`).
- AI integration is handled in `services/geminiService.ts`.
- Resume data is stored in markdown (e.g., `CV_Bruno_Mineo.md`).

## Key Workflows
- **Local development:**
  - Install dependencies: `npm install`
  - Set `GEMINI_API_KEY` in `.env.local` (not committed)
  - Start dev server: `npm run dev`
- **No built-in tests**: No test framework or scripts are present.

## Patterns & Conventions
- **Component structure:**
  - UI is modularized in `components/`.
  - Data and service logic are separated in `services/`.
- **Type safety:**
  - Shared types are in `types.ts` and `constants.ts`.
- **Resume data:**
  - Markdown files (e.g., `CV_Bruno_Mineo.md`) are used for resume content.
  - Any new resume should follow the markdown structure in this file.
- **API integration:**
  - All Gemini API calls are abstracted in `services/geminiService.ts`.
  - Use this service for any AI-related features.

## External Integrations
- **Gemini API:** Requires API key in `.env.local`.
- **No other external services** are integrated by default.

## Examples
- To add a new AI feature, create a function in `geminiService.ts` and call it from a component.
- To support a new resume, add a markdown file and update the UI to reference it.

## References
- See `README.md` for setup instructions.
- See `CV_Bruno_Mineo.md` for resume markdown structure.
- See `services/geminiService.ts` for AI integration patterns.

---
For questions or unclear patterns, review the above files or ask for clarification.
