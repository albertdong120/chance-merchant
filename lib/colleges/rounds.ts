import { roundName, type CollegeConfig } from "./index";

/**
 * A stored run's round, for the history pages: the school's own name for it.
 * Tolerates a missing college (removed since) and runs saved before earlyRound existed.
 */
export const roundLabel = (c: CollegeConfig | undefined, input: { round?: unknown; earlyRound?: unknown } | null | undefined) => {
  const round = input?.round === "early" ? "early" : "regular";
  if (!c) return round === "early" ? "Early" : "Regular Decision";
  return roundName(c, { round, earlyRound: typeof input?.earlyRound === "string" ? input.earlyRound : "" });
};
