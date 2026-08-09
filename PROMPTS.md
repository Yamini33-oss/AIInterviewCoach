# InterVue AI - Vibe Coding Prompts

## 1. Initial Design & Project Setup

> You are a senior product designer, creative director, and full-stack engineer creating an award-worthy hackathon project. Your goal is NOT to create a generic SaaS dashboard or ChatGPT clone. The UI must look like it belongs on Awwwards or Behance.
>
> PROJECT
> Create a premium full-stack web application called "InterVue AI".
>
> Tagline:
> Adaptive Technical Interviews for Modern AI Engineers.
>
> TECH STACK
>
> Frontend:
>
> * React
> * Vite
> * TypeScript
> * Tailwind CSS
> * Framer Motion
> * Lucide React
>
> Backend:
>
> * Node.js
> * Express
> * TypeScript
>
> IMPORTANT
>
> Do NOT implement interview logic yet.
>
> Do NOT create authentication.
>
> Do NOT create a database.
>
> Do NOT create API functionality beyond the basic project structure.
>
> Only create the complete frontend design system, layout, navigation, reusable components, routing, responsive design, and backend folder structure.
>
> =========================
> DESIGN DIRECTION
> ================
>
> This should NOT resemble:
>
> ❌ ChatGPT
> ❌ Cursor
> ❌ Linear
> ❌ Vercel Dashboard
> ❌ Tailwind Admin
> ❌ Glassmorphism SaaS
>
> Instead it should feel like:
>
> Apple × Stripe × Behance × Awwwards
>
> Design language:
>
> * Editorial
> * Premium
> * Elegant
> * Soft
> * Artistic
> * Bold typography
> * Warm and modern
>
> Color Palette
>
> Background:
> Warm cream (#FFF8F2)
>
> Primary:
> Deep Violet (#6D4AFF)
>
> Accent:
> Coral (#FF6B6B)
>
> Accent:
> Warm Orange (#FF9F43)
>
> Accent:
> Pink (#FF5DA2)
>
> Text:
> Near Black (#141414)
>
> Large areas of whitespace.
>
> Rounded corners.
>
> Smooth shadows.
>
> Soft gradients.
>
> NO dark mode.
>
> NO cyberpunk.
>
> NO blue gradients.
>
> =========================
> VISUAL STYLE
> ============
>
> Create large abstract flowing ribbon artwork across hero sections.
>
> Use organic colorful wave/ribbon shapes inspired by premium abstract 3D illustrations.
>
> The ribbons should blend:
>
> violet
> orange
> pink
> coral
>
> They should become part of the page background.
>
> The entire website should feel energetic without becoming noisy.
>
> Use subtle floating animations.
>
> Use Framer Motion for page transitions.
>
> =========================
> TYPOGRAPHY
> ==========
>
> Large editorial headlines.
>
> Clean modern sans-serif.
>
> Big spacing.
>
> Luxury magazine feel.
>
> =========================
> PAGES
> =====
>
> Create these pages only.
>
> Landing Page
>
> Interview Screen
>
> Feedback Screen
>
> 404 Page
>
> Each page should have its own visual identity while sharing the same design system.
>
> =========================
> LANDING PAGE
> ============
>
> Create an immersive hero section.
>
> Huge headline.
>
> Beautiful abstract background ribbons.
>
> Strong CTA.
>
> Feature cards.
>
> How It Works section.
>
> Curriculum section.
>
> Footer.
>
> Everything should feel handcrafted.
>
> =========================
> INTERVIEW SCREEN
> ================
>
> Do NOT make it look like ChatGPT.
>
> Split layout.
>
> Left
>
> Candidate Progress
>
> Current Module
>
> Question Counter
>
> Journey Timeline
>
> Right
>
> Current Question
>
> Large Answer Area
>
> Submit Button
>
> The conversation should feel like an interview room, not a messaging app.
>
> =========================
> FEEDBACK PAGE
> =============
>
> Premium report.
>
> Circular score visualization.
>
> Strength cards.
>
> Improvement cards.
>
> Recommended curriculum modules.
>
> Elegant charts using Recharts.
>
> Beautiful animations.
>
> =========================
> RESPONSIVE
> ==========
>
> Perfect mobile experience.
>
> Perfect desktop experience.
>
> Tablet optimized.
>
> =========================
> CODE QUALITY
> ============
>
> Create reusable components.
>
> Organize folders cleanly.
>
> Use TypeScript.
>
> Follow modern React architecture.
>
> Create mock data only.

## 2. Interview Engine Implementation

> Now implement the interview engine according to the provided hackathon files.
>
> Use curriculum.json and candidates.json as the ONLY source of curriculum and candidate information.
>
> Follow the API contract defined in technical-specs.md.
>
> Requirements:
>
> Load candidates from candidates.json.
>
> Display a candidate selection screen.
>
> When a candidate is selected, start an interview.
>
> Create an Interview Planner that analyzes:
> completed curriculum days
> skipped days
> learning signals
> attempts
>
> Generate an interview plan of at least 8 questions covering at least 4 curriculum days.
>
> Questions must adapt to the candidate's learning journey.
>
> Generate intelligent follow-up questions based on previous answers.
>
> Maintain conversation context using the sessionId exactly as defined in the technical specification.
>
> At the end of the interview, generate structured feedback containing:
> summary
> strengths
> gaps
> recommended curriculum days to revisit
>
> Keep the existing premium UI unchanged.
>
> Use mocked AI responses where necessary if API keys are not yet configured.
>
> Organize the logic into reusable services:
> planner
> interviewEngine
> memory
> feedback
>
> No backend logic yet.
>
> Focus entirely on producing an award-worthy design foundation suitable for a premium AI product.

## 3. Hackathon Files Integration

> The required hackathon files have now been added to the project.
>
> Files:
>
> backend/data/curriculum.json
> backend/data/candidates.json
> docs/technical-specs.md
>
> First, read and analyze all three files completely. Do not generate your own curriculum, candidates, or API specification. Treat these files as the single source of truth for the entire application.
>
> After understanding them:
>
> Verify that you understand the data structures and required API contract.
>
> Build the interview engine strictly according to technical-specs.md.
>
> Use curriculum.json to generate curriculum-aware interview questions.
>
> Use candidates.json to personalize the interview based on completed missions, skipped topics, attempts, and learning signals.
>
> Preserve the existing UI completely. Do not redesign or replace any components.
>
> Organize the implementation into reusable services (planner, interviewEngine, memory, feedback).
>
> If anything in the specification is unclear, stop and ask instead of making assumptions.
>
> Before writing code, briefly summarize what you understood from the three files so I can verify it.
>
> Continue.

## 4. LLM Evaluation

> One important improvement:
>
> Do not rely primarily on keyword matching or answer length for evaluation.
>
> Use an LLM-based evaluation pipeline whenever an API key is configured (Groq, OpenAI, or Gemini).
>
> The LLM should:
>
> Evaluate conceptual understanding.
>
> Generate natural follow-up questions.
>
> Maintain interview context.
>
> Produce personalized feedback.
>
> If no API key is configured, automatically fall back to a deterministic mock evaluator so the application still works.
>
> Preserve the existing UI and the API contract exactly as defined.

## 5. Vite Import Fix

> Fix the current Vite import error only.
>
> The error is:
>
> Failed to resolve import "@/backend/data/candidates.json" from "src/lib/services/data.ts"
>
> Do NOT redesign, rewrite, or modify the existing UI.
>
> First inspect the actual project filesystem and locate the three hackathon files that were uploaded:
>
> curriculum.json
> candidates.json
> technical-specs.md
>
> If curriculum.json and candidates.json are not physically present at:
>
> backend/data/curriculum.json
> backend/data/candidates.json
>
> then place/copy them there from the uploaded project files.
>
> Then verify that these imports resolve correctly:
>
> @/backend/data/candidates.json
> @/backend/data/curriculum.json
>
> If the @ alias does not resolve to the project root, fix the Vite/TypeScript alias configuration instead of changing the architecture.
>
> Do not create replacement/mock curriculum or candidate files.
>
> After fixing the import, run the build and fix only errors caused by this issue.
>
> Preserve the existing premium InterVue AI UI exactly as it is.

## 6. Interview Flow Debugging

> Do NOT modify the UI or redesign anything.
>
> I am testing the current InterVue AI interview flow.
>
> In the current interview screen for candidate Sarah Johnson, I see:
>
> Q2 / 10
>
> Sidebar shows Day 7, Day 8, Day 10, Day 12...
>
> The active question displayed is Day 12: Prompt Engineering Fundamentals
>
> The sidebar appears to highlight Day 8
>
> Before changing any code, inspect:
>
> Sarah Johnson's exact entry in candidates.json
>
> The interview planner output for Sarah
>
> The interview session state and question index
>
> The mapping between the current question and the sidebar progress
>
> How curriculum days are selected and ordered
>
> Determine whether the current behavior is correct according to candidates.json and the hackathon requirements.
>
> Specifically verify:
>
> What should Sarah's first planned curriculum day be?
>
> What is the complete planned sequence of at least 8 questions?
>
> Why is the UI showing Q2/10 while the displayed question is Day 12?
>
> Why does the sidebar highlight Day 8 while the displayed question is Day 12?
>
> Do not invent or modify curriculum/candidate data.
>
> Do not redesign the UI.
>
> Do not change the API contract.
>
> If there is a logic/state synchronization bug, explain the exact cause and propose the smallest fix.
