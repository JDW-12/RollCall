/**
 * What the live round's main button does on a given hole.
 *
 * The last hole must finish the round (back to the card) whether or not a
 * score has been entered yet: with no score it saves par first, then leaves.
 * Before this, "Last hole done" did nothing and a par save on the last hole
 * never advanced, so there was no way out of play mode from that button.
 */
export type LiveRoundAdvance =
  | { kind: "save-par-next"; label: string }
  | { kind: "next"; label: string }
  | { kind: "save-par-finish"; label: string }
  | { kind: "finish"; label: string };

export function liveRoundAdvance(score: number | null, idx: number, holeCount: number, par: number): LiveRoundAdvance {
  const last = idx >= holeCount - 1;
  if (score === null) {
    return last ? { kind: "save-par-finish", label: `Par ${par}, finish` } : { kind: "save-par-next", label: `Par ${par}, next` };
  }
  return last ? { kind: "finish", label: "Last hole done" } : { kind: "next", label: "Next hole" };
}
