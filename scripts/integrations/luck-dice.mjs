// ── Scorpious187's Custom Items ───────────────────────────────────────────────
// Scorpious187's Luck Dice Automation, native dnd5e 6 mode (active whenever Midi-QoL is not).
//
// Its native hooks read the activity a roll comes from (config.subject /
// data.subject), and a channeled spell's attack rolls come from the channeled
// copy (see chat resolution in spell-conduit.mjs). So its range check, ray
// firing, target confirmation and Luck Dice on a miss all see the conduit's
// range and attack bonus.
//
// Luck Dice also adds range of its own: Distant Spell and its Eldritch Spear
// when a spell is cast, Spell Sniper when the attack is checked. This file asks
// its own functions what they come to, so the conduit measures with the range
// Luck Dice will allow and its attack rolls carry it. They're loaded when Luck
// Dice is active; without them (or if they move) nothing is added.

import { log } from "../shared.mjs";

export const LDA_ID = "scorpious187s-luck-dice-automation";

/** Luck Dice is running its native dnd5e mode. */
export function luckDiceNative() {
  return !!game.modules.get(LDA_ID)?.active && !game.modules.get("midi-qol")?.active;
}

/** Luck Dice's own (window.LDA) setting readers, when they're there. */
const lda = () => globalThis.LDA ?? null;

/** Luck Dice's range functions: { castRange, castOptions, eldritchSpearRange, rulesOf, ac5eCovers }, once loaded. */
let native = null;

/** Load Luck Dice's range functions. Call on ready, when Luck Dice has set itself up. */
export async function loadLuckDice() {
  if (!luckDiceNative()) return;
  // Relative, like the library's: an absolute "/modules/..." import breaks under a route prefix.
  const path = `../../../${LDA_ID}/scripts/native`;
  try {
    const [advantage, metamagic, invocations] = await Promise.all(
      ["advantage", "metamagic", "invocations"].map(name => import(`${path}/${name}.mjs`)));
    const found = {
      castRange: metamagic.castRange, castOptions: metamagic.castOptions, eldritchSpearRange: invocations.eldritchSpearRange,
      rulesOf: advantage.rulesOf, ac5eCovers: advantage.ac5eCovers
    };
    const missing = Object.keys(found).filter(name => typeof found[name] !== "function");
    if (missing.length) throw new Error(`not found: ${missing.join(", ")}`);
    native = found;
  } catch (err) {
    log.warn("Luck Dice's range functions couldn't be loaded — the range it adds to a channeled spell isn't counted", err);
  }
}

const attackAdvantage = () => {
  try { return !!lda()?.isAttackAdvantageEnabled?.(); } catch { return false; }
};

/** Automated Conditions 5e checks for out-of-range targets itself (Luck Dice then leaves it to it). */
function ac5eChecksRange() {
  if (!game.modules.get("automated-conditions-5e")?.active) return false;
  try {
    const checks = game.settings.get("automated-conditions-5e", "autoRangeChecks");
    return !!checks && typeof checks !== "string" && [...checks].includes("rangedOoR");
  } catch { return false; } // AC5E setting missing: Luck Dice does the check
}

/**
 * Luck Dice cancels attack rolls at targets beyond the attack's range (its "attack advantage" automation),
 * unless Automated Conditions 5e is set to do that instead.
 */
export function luckDiceCancelsOutOfRange() {
  return luckDiceNative() && attackAdvantage() && !ac5eChecksRange();
}

/**
 * How far an attack reaches with what Luck Dice adds: its Eldritch Spear, Distant Spell when chosen, and Spell
 * Sniper while Luck Dice or Automated Conditions 5e checks range. A conduit's multiple applies to all of it.
 * The activity's own range when nothing is added.
 * @param {Activity} activity              The attack; a channeled copy's before its casting's range is set.
 * @param {object} [options]
 * @param {boolean} [options.distant]      Cast with Distant Spell.
 * @param {number} [options.multiplier=1]  The conduit's range multiplier.
 * @returns {{value: number|null, units: string}}
 */
export function luckDiceReach(activity, { distant = false, multiplier = 1 } = {}) {
  const own = { value: activity.range?.value ?? null, units: activity.range?.units };
  if (!native || !luckDiceNative()) return own;
  try {
    let range = { ...own, ...(native.eldritchSpearRange(activity) ?? {}) };
    if (distant) range = range.units === "touch" ? { value: 30, units: "ft" } : { ...range, value: Number(range.value) * 2 };
    const sniper = (attackAdvantage() || ac5eChecksRange())
      ? activity.actor?.items?.find(i => i.system?.identifier === "spell-sniper") : null;
    if (sniper && Number(range.value) > 0 && ["ft", "m"].includes(range.units)) {
      const feet = range.units === "m" ? 0.3 : 1;
      if (native.rulesOf(sniper) === "2014") range.value *= 2;
      else if (range.value / multiplier >= 10 * feet) range.value += 60 * feet * multiplier;
    }
    return range;
  } catch (err) {
    log.error("Could not read the range Luck Dice adds", err);
    return own;
  }
}

/** Whether Luck Dice will offer this casting Distant Spell, with the Sorcery Points for it. */
export function luckDiceOffersDistant(activity, usageConfig = {}) {
  if (!native || !luckDiceNative()) return false;
  try { return !!native.castOptions(activity, usageConfig)?.some(o => o.key === "distant" && o.affordable); } catch { return false; }
}

/** Whether Distant Spell was chosen in the casting window. */
export function luckDiceDistantChosen(activity, usageConfig) {
  return usageConfig?.ldaMetamagic?.choice === "distant" && luckDiceOffersDistant(activity, usageConfig);
}

/**
 * The range Luck Dice gives this casting's attacks, or null when it changes nothing. Luck Dice puts it on dnd5e's
 * working clone and on the actor's own spell; a channeled copy is neither, so the conduit puts it on the copy.
 */
export function luckDiceCastRange(activity, distant) {
  if (!native || !luckDiceNative()) return null;
  try { return native.castRange(activity, distant ? "distant" : null); } catch (err) {
    log.error("Could not read the range Luck Dice gives this casting", err);
    return null;
  }
}
