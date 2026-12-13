# Corrections to the front-end handoff (`docs/source/frontend-handoff.md`)

The handoff lives in the claude.ai Project (Alaa keeps it). These are places where the built DS and the Strategy reference show the handoff text is wrong or incomplete. Apply them in the next handoff update; code already follows the corrected version.

| # | Handoff says | Correct | Why | Recorded |
|---|---|---|---|---|
| 1 | §7 Scale editors (l.1015): remove button `aria-label` "Remove value" | "Remove {row}", e.g. "Remove Initial" | The handoff accessibility pattern: each remove button names its row, so a list of them is not "Remove value" ×5 | 13 Dec (Alaa) |
| 2 | §9 ChangeElementDialog (l.1669): "Reviewer's request" (straight apostrophe) | "Reviewer’s request" (typographic apostrophe ’) | The Strategy reference and the DS use ’ | 13 Dec (Alaa) |
| 3 | §7 RecordForm (l.1189): Team Members columns "Member · Role · remove" | Member · Role · Department · remove | The Strategy reference (Add · Project strategy element, 5653:43242) has the Department column | 13 Dec (Strategy reference check) |
