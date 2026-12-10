# 📄 Meeting Minutes — Document 1
**Topic:** Project Management Documentation, QA Test Cases & Mobile Responsiveness (`[MOB-01]`) Task Planning

* **Project:** ScholarSync — Cross-Platform AI-Powered Interactive Study Companion & Knowledge Workspace
* **Group:** AppDev Group 1 (CS-A)
* **Date:** November 28, 2026
* **Time:** 8:00 PM – 9:30 PM PHT
* **Venue / Platform:** Online Sync (Discord / Google Meet)
* **Presided By:** Keith Brian Laranjo (Team Leader)
* **Recorded By:** Aron Avila & Jerlyn Valdez (Project Managers)

---

## 👥 Attendees

| Member | Role | Attendance |
|---|---|---|
| **Keith Brian Laranjo** | Team Leader & Full-Stack System Architect | Present |
| **John Vencie R. Sales** | Developer (Frontend & Backend Engineer) | Present |
| **Vincel Esguera** | Developer (Frontend & Backend Engineer) | Present |
| **Aron Avila** | Project Manager (Documentation & Taskboard Lead) | Present |
| **Jerlyn Valdez** | Project Manager (Documentation & Taskboard Support) | Present |
| **Cristyl Tubog** | Quality Assurance (QA) Tester & Review Specialist | Present |

---

## 📋 Agenda

1. Audit and alignment of **Project Manager Documentation** (`ROADMAP.md`, `MILESTONES.md`, `PROJECT_PROPOSAL.md`, and GitHub Project #3 Kanban board).
2. Review of **QA Test Cases & Postman Test Suite** (`QA-GUIDE.md` & `ScholarSync_Postman_Collection.json`) for Sprint 3 verification.
3. Scoping, task breakdown, and assignment of the final **Mobile Responsive UI (`[MOB-01]`)** deliverable.

---

## 💬 Discussion Summary

### 1. Project Manager Documentation & Roadmap Hygiene
* Reviewed the team's grading rubric feedback regarding the **GitHub Roadmap & Project Board**: previous tasks shared overlapping start/target dates, and duplicate `FE-04` entries appeared in the backlog.
* Agreed to keep GitHub Project #3 strictly clean and staggered:
  * **`[FE-04]` User Preferences & App Settings Hub (Issue #50 / PR #51):** `Nov 28 – Dec 02`
  * **`[MOB-01]` Full Mobile Responsive UI (Issue #57):** `Dec 03 – Dec 10`
* Confirmed that `docs/ROADMAP.md` and `docs/MILESTONES.md` must stay 100% synchronized with live GitHub Project #3 cards, assignees, and milestones.

### 2. QA Test Cases & Verification Standards
* Cristyl Tubog (QA Lead) presented the QA testing checklist covering:
  * End-to-end API testing via `docs/ScholarSync_Postman_Collection.json` and Swagger UI (`http://localhost:5000/api-docs`).
  * Functional regression tests for Clerk authentication, standalone admin portal (`/admin-login` restricted to `admin@gmail.com`), PDF upload/parsing, Groq RAG chat & summaries, Vapi voice tutoring, Active Recall quizzes/flashcards, and `/settings` accent themes.
  * Mandatory local branch checkout (`git checkout <branch>`) and production build check (`npm run build`) before approving or merging any Pull Request.

### 3. Mobile Responsive UI (`[MOB-01]`) Task Scoping & Assignment
* Discussed making every page in ScholarSync fully usable on mobile screens (`< 768px`, tested at `375×812` and `390×844` plus real Android devices over Wi-Fi) as a required final release deliverable.
* Created **Issue #57 (`[MOB-01] Full Mobile Responsive UI`)** with detailed developer instructions covering:
  * Viewport meta configuration and global `overflow-x-hidden` protection.
  * Minimum `44×44px` touch targets across interactive controls.
  * Mobile-adapted `ChatInterface` workspace switcher and thumb-accessible Voice mic placement.
  * Swipe-up / collapsible Bottom Sheet drawer for `ReaderStudyPane` on `< 768px` screens.
  * Touch swipe gestures on Active Recall flashcards (`QuizModal`).
* Assigned implementation of Issue #57 to developers **John Vencie R. Sales** (`@VencieSales`) and **Vincel Esguera** (`@vincelesguera33-alt`), with **Cristyl Tubog** assigned as QA Reviewer.

---

## ✅ Decisions Made

* Cleaned GitHub Project #3 to remove duplicate and unscheduled placeholder tasks, leaving only verified Sprint 3 work packages with distinct staggered dates.
* Assigned `[MOB-01]` (Issue #57) to John Vencie Sales and Vincel Esguera on target branch `feature/mob-01-mobile-responsive-ui`.
* Required all PRs to pass local QA verification, responsive viewport checks, and `npm run build` prior to merging into `main`.

---

## 📌 Action Items

| Action Item | Assigned To | Target Window | Status |
|---|---|---|---|
| Maintain staggered dates & clean Kanban statuses on GitHub Project #3 and docs | Aron Avila, Jerlyn Valdez | Nov 28 – Dec 02 | Completed |
| Execute QA test cases against `[FE-04]` Settings Hub (PR #51) | Cristyl Tubog | Nov 28 – Dec 03 | Completed |
| Implement `[MOB-01]` Mobile Responsive UI per Issue #57 checklist & open PR | John Vencie Sales, Vincel Esguera | Dec 03 – Dec 10 | Assigned |

---

## ✍️ Sign-Off

* **Prepared by:** Aron Avila & Jerlyn Valdez *(Project Managers)*
* **Reviewed by:** Cristyl Tubog *(QA Lead)*
* **Approved by:** Keith Brian Laranjo *(Team Leader)*
