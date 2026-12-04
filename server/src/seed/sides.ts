/**
 * Which kind of work a checklist task is, so every member's list visibly covers both:
 *   be = code (files under ananse/, notebooks/, tests/, evaluation/, app.py, models/…)
 *   fe = writing (docs/, the report, slides, the datasheet, *.md)
 *   both = both (Git set-up, reviewing PRs)
 *   "" = neither (meetings, checks, uploads, the viva)
 * The flags live next to each task in data.ts.
 */
export { sideOf, type Side } from "./data";
