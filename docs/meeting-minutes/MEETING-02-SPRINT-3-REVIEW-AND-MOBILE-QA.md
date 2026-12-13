# Meeting Minutes

Date: December 4, 2026
Time: 8:00 PM to 8:50 PM (PHT)
Platform: Online

Attendees:
- Keith Brian (Leader)
- Vencie Sales (Developer)
- Vincel Esguera (Developer)
- Aron Avila (Project Manager)
- Jerlyn Valdez (Project Manager)
- Cristyl Tubog (QA)

## Agenda
1. Checking if the FE-04 Settings Hub (PR #51) was merged
2. QA check of the MOB-01 Mobile Responsive UI (Issue #57, PR #59 and PR #60)
3. Mobile UI fixes and build check

## Discussion
PR #51, which added the /settings page and the theme palettes, was merged into main on Dec 3. Issue #50 is now marked as done.

We found that PR #59 had been closed without being merged, so main still didn't have the mobile fixes. The team went through the mobile layout again and fixed what was left. The fixes were:
- Touch targets were made at least 44px.
- The reader now uses h-dvh so it fits the screen properly.
- The Study Guide is now a bottom sheet you can