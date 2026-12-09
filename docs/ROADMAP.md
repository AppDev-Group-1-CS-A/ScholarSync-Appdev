# 🗺️ ScholarSync — Development Roadmap & Timeline

**Repository:** [AppDev-Group-1-CS-A/ScholarSync-Appdev](https://github.com/AppDev-Group-1-CS-A/ScholarSync-Appdev)  
**Project Board:** [GitHub Projects #3 (Kanban)](https://github.com/orgs/AppDev-Group-1-CS-A/projects/3)  
**Methodology:** Agile / Scrum (2-Week Sprints)  

---

## 🧭 Visual Sprint Progression

```mermaid
flowchart LR
    S1["Sprint 1: Baseline Architecture\n(Oct 19 – Oct 26)\n✅ 100% Complete"] --> S2["Sprint 2: Core Study Tools\n(Oct 27 – Nov 12)\n✅ 100% Complete"]
    S2 --> S3["Sprint 3: Settings & Mobile UI\n(Nov 13 – Dec 09)\n✅ 100% Complete"]
    S3 --> V1["Final Course Presentation\n& Defense Release"]
```

---

## 📅 Sprint Schedule & Release Goals

| Phase | Window | Focus / Deliverable Target | Status |
|:---|:---:|:---|:---:|
| **Sprint 1** | Oct 19 – Oct 26 | Multi-tier decoupled architecture, Express REST API, MongoDB connection, RAG Q&A, and basic voice assistant. | **Completed** |
| **Sprint 2** | Oct 27 – Nov 12 | Study workspace: Themes (Sepia/Dark), persistent chat, AI quiz generator, chapter summaries, Swagger docs, and admin portal. | **Completed** |
| **Sprint 3** | Nov 13 – Dec 09 | Centralized Settings Hub (`/settings` with 6 theme palettes), full mobile responsive UI (`< 768px`), bottom sheet, and flashcard touch gestures. | **Completed** |

---

## 🔮 Sprint 3 Work Packages (Delivered Roadmap)

| Issue # | Task Code | Work Package | Assignee | Priority | Roadmap Window | Acceptance Criteria |
|:---:|:---:|:---|:---|:---:|:---:|:---|
| **#50** | **[FE-04]** | **User Preferences & App Settings Hub** | Aron / Jerlyn / Sales | `High` | Nov 28 – Dec 02 | Standalone `/settings` view with persistent theme defaults, AI tone selection, and mobile layout. *(PR #51 Merged)* |
| **#57** | **[MOB-01]** | **Full Mobile Responsive UI** | Vencie Sales / Vincel Esguera | `High` | Dec 03 – Dec 10 | All screens usable on mobile (`< 768px`): bottom sheet study pane, flashcard swipe gestures, `44px` touch targets, and zero horizontal overflow. *(PR #60 Merged)* |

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

