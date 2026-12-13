# Meeting Minutes

Date: December 9, 2026
Time: 7:30 PM to 8:30 PM (PHT)
Platform: Online

Attendees:
- Keith Brian (Leader)
- Vencie Sales (Developer)
- Vincel Esguera (Developer)
- Aron Avila (Project Manager)
- Jerlyn Valdez (Project Manager)
- Cristyl Tubog (QA)

## Agenda
1. Final build and runtime check of the backend and frontend
2. Final cleanup of GitHub Project #3 and the milestones
3. Final defense and demo walkthrough

## Discussion
We checked the backend on port 5000 first. tsc --noEmit and npm run build both passed. The /health, /api-docs, and /api/books endpoints all returned 200 OK. The API docs list 21 paths, and /api/books pulls its data from MongoDB Atlas.

Next we checked the frontend on port 3000. tsc --noEmit and npm run build passed for all 11 routes, and the live pages loaded without errors.

On GitHub, there are no open issues or PRs left. We also confirmed that no .env files or secrets are tracked in the repo. Milestones #2 and #3 were closed. ROADMAP.md and MILESTONES.md were updated to show the project as complete.

The team agreed that main will be the final build for submission. We also decided who will present each part of the demo during the defense.

## Action Items
- Everyone will run dev:backend and dev:frontend and go through the demo once before the presentation.
- Aron, Jerlyn, and Cristyl will have Project #3, PROJECT_PROPOSAL.md, the Postman collection, and the Swagger docs ready to show.
- Keith, Vencie, and Vincel will present the live full-stack demo and show how the app works on mobile.