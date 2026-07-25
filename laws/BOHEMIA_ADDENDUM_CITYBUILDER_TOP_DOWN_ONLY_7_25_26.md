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

## DONE THE SAME DAY: THE CITY TAB NOW LOADS THE TOP-DOWN BUILDER
The top-down city-builder (BOHEMIA_CITY_CURRENT.html: BUILD / DEMOLISH / BUILD
BIG 2x2, the delta over the generator) is now what the alpha's CITY tab opens.
The tab's dynamic loader was repointed (fr.src='BOHEMIA_CITY_CURRENT.html') so
tapping CITY drops you straight into the top-down builder: tap a plot to
DEMOLISH to desert, BUILD a district, or BUILD BIG. The isometric roam app
(CITY_B64) is retired from the tab but kept in-file (not graveyarded).

## THIS SUPERSEDES THE 7/19 HIJACK LOCK (newest-date-wins)
The 7/19 post-mortem locked the alpha so the CITY tab ALWAYS booted the
isometric streaming city (CITY_B64) and the flat aerial builder stayed "wired
nowhere" — because back then a stray STATIC cityFrame made the flat map load by
mistake when Paolo wanted the iso city. Paolo's 7/25 ruling reverses which one
the CITY tab should show: the flat top-down builder is now the intended target.
gates/city_tab_gate.js section 4 was flipped to match (it now REQUIRES
fr.src='BOHEMIA_CITY_CURRENT.html' in the alpha), while keeping the real
anti-hijack lesson: the boot stays DYNAMIC (loader guard intact, no pre-planted
static iframe) so a fresh tab-open always builds the frame itself.

## SUPERSEDES / RELATES
- Does not supersede any prior law; it is the first explicit ruling on
  builder-view vs roam-view separation.
- Relates to CELL-IS-PLOT (each overmap cell is a plot) and the 7/18
  city-builder foundation (delete-to-desert, 4-lot buildings) — those already
  assumed a top-down plot grid; this makes "top-down only" explicit and locked.
