export type ExhibitId =
  | "banks" | "hertz" | "aegean" | "vault" | "parmax"
  | "about" | "experience" | "skills" | "articles" | "collaborate" | "arcade";

/** Exhibits whose popup is a project case study. */
export type ProjectId = "banks" | "hertz" | "aegean" | "vault" | "parmax";

export type Facing = "left" | "right";

export interface Exhibit {
  id: ExhibitId;
  /** Short name for the mini map, museum label and prompt. */
  title: string;
  /** Second line of the museum label. */
  caption: string;
  /** Verb shown in the prompt, e.g. "View". */
  action: string;
  /** Centre of the piece, in world units. */
  x: number;
  /** Box in world units. `y` is the top edge. */
  y: number;
  width: number;
  height: number;
}
