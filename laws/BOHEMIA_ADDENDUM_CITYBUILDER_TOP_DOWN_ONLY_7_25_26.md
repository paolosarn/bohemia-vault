# BOHEMIA ADDENDUM — CITYBUILDER IS TOP-DOWN ONLY (Paolo 7/25/26, LOCKED)

## THE RULING
Paolo, asked whether the city-builder verbs (BUILD / DEMOLISH / the 4-lot BIG
BUILDINGS) should be folded into the walk-around isometric CITY view or kept as
a separate top-down map: **"Top down only."**

So it locks:
- **The CITYBUILDER is a TOP-DOWN surface, always.** You place, demolish, and
  grow buildings (including 4-lot big buildings) looking straight down at the
  plots. Never inside the isometric roam view.
- **The isometric CITY view stays what it is: ROAMING**, not building. You walk
  and drive the streets there (DROP IN), you do not edit the city there. (Its
  top toolbar was cleaned the same day — that view is kept, just for traversal.)
- These are two different surfaces on purpose. Building = top-down. Walking =
  isometric / the SLICE street walk.

## WHY THIS CAME UP (the disconnect it fixes)
The alpha has a CITY tab and a MAP tab. The CITY tab opens the isometric roam
app (CITY_B64). The MAP tab opens the top-down valley aerial. The 4-lot
BIG-BUILDINGS city-builder shipped 7/25 (engine/bohemia_cityedit.js +
tools/bohemia_city_tab.py -> slices/BOHEMIA_CITY_CURRENT.html) is TOP-DOWN and
correct per this ruling — but it was wired to NEITHER tab (orphaned), so Paolo
tapped CITY, got the isometric view, and could not find where to build. That is
the confusion this ruling resolves: the top-down builder needs a top-down HOME,
and it must never be jammed into the isometric view.

## THE STANDING JOB THIS CREATES (mechanism, not yet placed)
The top-down city-builder (BOHEMIA_CITY_CURRENT.html: BUILD / DEMOLISH / BUILD
BIG 2x2, the delta over the generator) must become REACHABLE as a top-down
surface. It shares the family of top-down map surfaces (the MAP tab's
BOHEMIA_MAP_CURRENT.html) — so wiring it is a cross-surface step that must be
coordinated (one-system-one-session) rather than jammed in blind. Recorded in
the handoff as the next city step; the isometric CITY view is left intact.

## SUPERSEDES / RELATES
- Does not supersede any prior law; it is the first explicit ruling on
  builder-view vs roam-view separation.
- Relates to CELL-IS-PLOT (each overmap cell is a plot) and the 7/18
  city-builder foundation (delete-to-desert, 4-lot buildings) — those already
  assumed a top-down plot grid; this makes "top-down only" explicit and locked.
