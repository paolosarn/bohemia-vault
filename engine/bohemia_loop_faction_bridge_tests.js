/* bohemia_loop_faction_bridge_tests.js — proves THE WORLD BRIDGE (7/25): a
   quest's own @DO faction/advance_territory effects actually reach the REAL
   ctx.factions the moment it resolves, not just the quest's own scratch state.
   Before this bridge every canon quest already wrote real faction deltas
   (@DO faction TRADES +8) — the engine just never applied them anywhere.
   Headless: `node engine/bohemia_loop_faction_bridge_tests.js`. */
'use strict';
var Loop = require('./bohemia_loop.js');

var pass = 0, fail = 0;
function ok(c, m) { if (c) { pass++; } else { fail++; console.log('  FAIL: ' + m); } }
function pick(v, s) { return (v.options || []).filter(function (o) { return o.text.indexOf(s) >= 0; })[0]; }

/* the real canon graph loads by DEFAULT now — the live game never passed
   opts.factionGraph, so before this fix ctx.factions was permanently empty. */
var ctx0 = Loop.boot({ seed: 'faction-bridge-default' });
ok(ctx0.factions.factions.size > 0, 'the real faction graph loads by default (no opts.factionGraph needed)');
ok(ctx0.factions.factions.has('Trades'), 'the real graph is the canon one (Trades is a real faction)');

/* an explicit override still wins (tests/gates inject their own graph) */
var ctxOverride = Loop.boot({ seed: 'faction-bridge-override', factionGraph: null });
ok(ctxOverride.factions.factions.size === 0, 'an explicit factionGraph:null still opts out (override always wins)');

var STANDING_Q = [
  '@QUEST bridge_standing  Bridge Standing Test',
  '@ACT 1', '@ONCE true',
  '@STAGE 10', '  @LOG opening',
  '@STAGE 20 COMPLETE #notable', '  @LOG resolved', '  @DO faction TRADES +8',
  '@TALK open speaker=k entry=stage>=10',
  '  @SAY hi', '  @OPT "resolve it" [gate: none] -> END  @DO set_stage 20',
  '@END',
].join('\n');

var ctx = Loop.boot({ seed: 'faction-bridge-test' });
var before = ctx.factions.factions.get('Trades').standingWith('player');
ok(before === 0, 'TRADES standing with player starts at 0 (sanity)');

var rt = ctx.quests.start(STANDING_Q);
rt.begin('open');
rt.choose(pick(rt.view(), 'resolve it').i);
ok(rt.state.done === true, 'the quest completed');
var after = ctx.factions.factions.get('Trades').standingWith('player');
ok(after === before + 8, 'STANDING: a quest\'s @DO faction TRADES +8 actually shifted the REAL faction standing (was ' + before + ', now ' + after + ')');

/* case-fold: quests write ALL-CAPS ids (@DO faction TRADES), the canon graph's
   own ids are Title Case ('Trades') — two vocabularies authored independently
   for the same 18 factions. The bridge must not silently no-op on the mismatch. */
ok(after !== before, 'faction id case-fold works (TRADES resolved to the real Trades entry, not silently dropped)');

/* TERRITORY: only ever moves opt-in, per the pacing law — never from an
   ordinary faction-standing bump, only an explicit @DO advance_territory. */
var TERRITORY_Q = [
  '@QUEST bridge_territory  Bridge Territory Test',
  '@ACT 1', '@ONCE true',
  '@STAGE 10', '  @LOG opening',
  '@STAGE 20 COMPLETE #notable', '  @LOG resolved', '  @DO advance_territory',
  '@TALK open speaker=k entry=stage>=10',
  '  @SAY hi', '  @OPT "resolve it" [gate: none] -> END  @DO set_stage 20',
  '@END',
].join('\n');
var NO_TERRITORY_Q = TERRITORY_Q.replace('  @DO advance_territory\n', '').replace('bridge_territory', 'bridge_no_territory');

var ctxT = Loop.boot({ seed: 'faction-bridge-territory' });
var calledWith = false;
var origAdvance = ctxT.factions.advanceRound.bind(ctxT.factions);
ctxT.factions.advanceRound = function (adj) { calledWith = true; return origAdvance(adj); };
var rtT = ctxT.quests.start(TERRITORY_Q);
rtT.begin('open');
rtT.choose(pick(rtT.view(), 'resolve it').i);
ok(calledWith === true, 'TERRITORY: @DO advance_territory actually fires the real advanceRound()');

var calledWithout = false;
ctxT.factions.advanceRound = function (adj) { calledWithout = true; return origAdvance(adj); };
var rtN = ctxT.quests.start(NO_TERRITORY_Q);
rtN.begin('open');
rtN.choose(pick(rtN.view(), 'resolve it').i);
ok(calledWithout === false, 'PACING LAW HELD: an ordinary quest resolution WITHOUT @DO advance_territory never touches advanceRound');

/* bare/legacy boot (no factions at all) never throws when a quest completes */
var ctxBare = Loop.boot({ seed: 'faction-bridge-bare', factionGraph: null });
var rtBare = ctxBare.quests.start(STANDING_Q);
rtBare.begin('open');
var threw = false;
try { rtBare.choose(pick(rtBare.view(), 'resolve it').i); } catch (e) { threw = true; }
ok(!threw, 'a quest with faction effects never throws when ctx.factions is empty (bare/legacy boot)');

console.log('LOOP FACTION BRIDGE TESTS: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
