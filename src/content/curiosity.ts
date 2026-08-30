/**
 * "Curiosity" — things worked out for no professional reason at all.
 *
 * Drawn from Ryan's own research notes. Every item is something he actually
 * chased down, not a list assembled to look well-read, and each keeps the
 * standard those notes set for themselves: causes in order, dates attached,
 * and a clear line between what is established and what is not.
 *
 * DELIBERATE OMISSIONS. The same notes cover 9/11 and al-Qaeda, American
 * military power, China-versus-United States comparisons, and the founding of
 * the Spanish missions in California. None of that appears here.
 *
 * The test each entry has to pass is not "is it true" — all of it is — but
 * "can a stranger reach a bad impression of Ryan from it in two seconds".
 * War, contested geopolitics, and colonisation recounted as pleasant trivia
 * all fail that test. The mission item failed it last: retelling a 1769
 * expedition that "planted a claim", and the mission towns it left behind, as
 * charming roadside history skips what those missions did to the Indigenous
 * people of California. Written carefully it could be fine; written short, on
 * a page whose job is to get him interviewed, it cannot be.
 *
 * Structure only. Prose lives in the locale dictionaries, keyed by id.
 */

export type CuriosityItem = { id: string };

/**
 * Vancouver used to sit here and now lives in four-cities.ts. It had a
 * personal half this section has no room for — Curiosity is deliberately
 * impersonal, an argument about places with no author in it — so it moved
 * where both halves can exist. Its sources moved with it.
 *
 * What remains is American, which the intro now states rather than leaves
 * unexplained.
 */
export const curiosity: CuriosityItem[] = [
  { id: "first-freeway" },
  { id: "cars-first" },
  { id: "alaska" },
];
