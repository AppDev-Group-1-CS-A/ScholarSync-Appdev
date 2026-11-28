# 🗺️ ScholarSync — Development Roadmap & Timeline

**Repository:** [AppDev-Group-1-CS-A/ScholarSync-Appdev](https://github.com/AppDev-Group-1-CS-A/ScholarSync-Appdev)  
**Project Board:** [GitHub Projects #3 (Kanban)](https://github.com/orgs/AppDev-Group-1-CS-A/projects/3)  
**Methodology:** Agile / Scrum (2-Week Sprints)  

---

## 🧭 Visual Sprint Progression

```mermaid
flowchart LR
    S1["Sprint 1: Baseline Architecture\n(Oct 19 – Oct 26)\n✅ 100% Complete"] --> S2["Sprint 2: Core Study Tools\n(Oct 27 – Nov 12)\n✅ 100% Complete"]
    S2 --> S3["Sprint 3: Polish & Packaging\n(Nov 13 – Nov 27)\n⏳ In Progress"]
    S3 --> V1["Final Course Presentation\n& Defense Release"]
```

---

## 📅 Sprint Schedule & Release Goals

| Phase | Window | Focus / Deliverable Target | Status |
|:---|:---:|:---|:---:|
| **Sprint 1** | Oct 19 – Oct 26 | Multi-tier decoupled architecture, Express REST API, MongoDB connection, RAG Q&A, and basic voice assistant. | **Completed** |
| **Sprint 2** | Oct 27 – Nov 12 | Study workspace: Themes (Sepia/Dark), persistent chat, AI quiz generator, chapter summaries, Swagger docs, and admin portal. | **Completed** |
| **Sprint 3** | Nov 13 – Nov 27 | Cross-platform builds (Capacitor Android APK, Electron Desktop), notes export, voice analytics, and automated E2E tests. | **Active** |

---

## 🔮 Sprint 3 Work Packages (Staggered GitHub Roadmap)

| Issue # | Task Code | Work Package | Assignee | Priority | Roadmap Window | Acceptance Criteria |
|:---:|:---:|:---|:---|:---:|:---:|:---|
| **#50** | **[FE-04]** | **User Preferences & App Settings Hub** | Aron / Jerlyn / Sales | `High` | Nov 28 – Dec 02 | Standalone `/settings` view with persistent theme defaults, AI tone selection, and mobile layout. |
| **#52** | **[EXP-01]** | **Study Notes & Summary Export** | Aron / Jerlyn | `Medium` | Dec 01 – Dec 05 | Export AI chapter summaries & quizzes as `.md` and `.pdf` files. |
| **#53** | **[MOB-02]** | **Capacitor Android Packaging (.apk)** | Vincel / Keith | `High` | Dec 04 – Dec 09 | Build signed APK, test offline document cache on physical Android device. |
| **#54** | **[VOICE-02]** | **Voice Telemetry & Session Transcripts** | Sales / Vincel | `Medium` | Dec 06 – Dec 10 | Dashboard view of total call minutes, past logs, and tutor transcripts. |
| **#55** | **[QA-03]** | **Automated E2E Regression Suite** | Cristyl / Vencie | `High` | Dec 08 – Dec 12 | Jest & Supertest automated smoke test suite for all 10 REST endpoints. |
| **#56** | **[DOCS-03]** | **Final Presentation Deck & Demo Script** | Full Team | `High` | Dec 11 – Dec 15 | 10-minute rehearsed team slide deck and live feature demonstration script. |

---

## 📊 Kanban Board Workflow & Task Priority Matrix

Managed live at **[GitHub Projects #3](https://github.com/orgs/AppDev-Group-1-CS-A/projects/3)**:

```text
[ 📋 Backlog ] ──► [ 📌 Ready (To Do) ] ──► [ ⏳ In Progress ] ──► [ 🔍 In Review / QA ] ──► [ ✅ Done ]
```

### Priority Definitions
* **`priority: high` (P0/P1):** Critical path deliverables satisfying core course rubric criteria (e.g. REST API, RAG, Quiz, Swagger). 24h SLA.
* **`priority: medium` (P2):** Essential functional and usability enhancements (e.g. Reader themes, mobile drawer, notes export). 48h SLA.
* **`priority: low` (P3):** Aesthetic tweaks, desktop shell packaging, and future exploratory features.

