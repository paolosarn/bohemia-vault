# COMBAT -> SOUND/MUSIC session requests (Paolo 7/24/26)

Two asks from Paolo that live in the MUSIC / character+sound engine, not in combat's
own synth. Combat can consume them once they exist; writing them here so the sound
session can pick them up. (ONE-SYSTEM-ONE-SESSION: combat won't fake these itself.)

---

## REQUEST 1 — BEAT-ONE DOUBLE VOLUME, ONLY WHILE COMBAT IS ACTIVE

**Paolo, verbatim intent:** "when combat is active (not when combat is not active) I need
beat one of all the songs, the beat one, like I'm pretty sure most of the time it's the
bass I'm fucking with. I need the bass to be double the volume while in combat. It really
needs to give that so that when it's set up to feel like a Dead Shot Dial you really feel
like that's the correct thing to hit on. All the beat ones, like the 808 and drums,
whatever instrument they chose at the time, double volume."

**The prompt to build against:**

> Add a combat-only mix flag to the music engine. When combat is ACTIVE (and ONLY then),
> emphasize **beat one of every bar** so the downbeat lands like a hit-marker:
> - Whatever voice(s) sit ON beat one of the bar (most often the bass / 808, but also
>   the kick/drum or whatever that song places there) play at roughly **DOUBLE volume /
>   +6 dB** on beat one specifically, for that first step of each bar.
> - This is a per-step gain boost on the downbeat, not a new sound and not a global
>   volume change. Beats 2, 3, 4 stay normal. It rides whatever instrument the song
>   already chose for beat one, per faction/song.
> - Purpose: the doubled downbeat is the metronome for the Dead Shot Dial. The player
>   should feel, in their body, exactly which beat is "the one to hit on." Ties directly
>   to the HERO-BEAT picker already built (the hero beat is WHERE it lands; this is HOW
>   HARD beat one hits).
> - Gate it on combat-active only. In the MUSIC tab / overworld, the mix stays flat.
>
> Combat already exposes whether it's active (the loop runs / the mute bridge). Expose a
> `combatActive`/`combatBeatEmphasis` signal the engine reads, or accept a postMessage
> from combat, whichever fits the engine.

---

## REQUEST 2 — OVERWORLD MUSIC IN COMBAT (retire the faction combat music)

**Paolo, verbatim:** "I don't want the faction music anymore. I've heard it so much, it's
not giving anymore, kind of sounds like auction. I just want the overworld music."

**Context:** combat's music is currently its own self-contained synth driven by the
13 FACTIONS (each faction = a combat song). Paolo is sick of that pool. He wants the
**overworld tracks** (the MUSIC canon: OVERWORLD DAY / DUSK / DAWN / NIGHT songs) playing
during combat instead.

**The bridge to build (sound/music side):**

> Feed combat the OVERWORLD day-phase tracks the same way the MUSIC tab already pushes
> faction song defs to the combat iframe (the `bohemiaMusic` postMessage with kick/bass/
> hat/scale/root/hero per slot). Add an "overworld pool" push so combat can play the
> overworld MORNING / DUSK / NIGHT songs.
> - **Tie it to combat's day-phase (already built, v55):** combat now rolls morning/dusk/
>   night per fight. The matching overworld track should play — dusk fight = the dusk
>   overworld song, night = night, etc. One clean mapping, and the music finally matches
>   the light.
> - Combat's side is small once the tracks arrive: swap the encounter music source from
>   `FAC()`'s faction synth to the pushed overworld track keyed by `G.dayPhase`. Combat
>   keeps the faction only for the visual floor palette (or that becomes day-phase too).
>
> Until the overworld tracks are exposed to combat, combat keeps playing faction music
> (it has no other songs of its own). This is the blocker to clear.

---

*Both requested by Paolo 7/24. Combat-side hooks are ready to consume them; the sound/
music engine owns the actual audio.*
