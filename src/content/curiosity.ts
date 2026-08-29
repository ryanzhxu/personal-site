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
 * Order matters. The middle three read as one argument about how cities get
 * their shape: a specific road, then the general principle, then the city that
 * was offered the same deal and refused it.
 *
 * On "vancouver" and the test above: it touches displacement and ethnicity,
 * which is why it was checked rather than assumed. It passes where the mission
 * item failed, because the harm here is the thing that was PREVENTED — the
 * item cannot gloss it, the refusal is the whole story — and it is settled,
 * commemorated local history rather than contested.
 *
 * Sources for the Vancouver dates and figures: CBC News, "How nixing a
 * downtown freeway 50 years ago made Vancouver one of the world's most
 * liveable cities"; BC An Untold History, "The Fight to Save Chinatown";
 * Eve Lazarus, "How the Chinese saved Strathcona". Not cited on the page,
 * because no other entry cites inline and one that did would look defensive.
 */
export const curiosity: CuriosityItem[] = [
  { id: "first-freeway" },
  { id: "cars-first" },
  { id: "vancouver" },
  { id: "alaska" },
];
