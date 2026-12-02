import type { Exhibit, ExhibitId, ProjectId } from "./types";

/**
 * World units: the room is WORLD_HEIGHT tall and is scaled to fit the stage
 * height, so 1 unit = stageHeight / WORLD_HEIGHT pixels.
 */
export const WORLD_HEIGHT = 720;
export const WORLD_WIDTH = 6700;
/** Where the wall meets the floor. */
export const WALL_BASE_Y = 560;
/** Where the character's feet rest. */
export const GROUND_Y = 640;
export const CHARACTER_HEIGHT = 230;
export const CHARACTER_WIDTH = 120;
export const START_X = 260;
export const MIN_X = 120;
export const MAX_X = WORLD_WIDTH - 120;
/** Units per second. */
export const WALK_SPEED = 340;
/** Max distance between character and exhibit centre to interact. */
export const REACH = 190;

export const EXHIBITS: Exhibit[] = [
  { id: "banks", title: "FabMisr, NBE & EG-Bank", caption: "Fintech, triptych", action: "View", x: 1120, y: 110, width: 480, height: 300 },
  { id: "hertz", title: "Hertz", caption: "Travel, road painting", action: "View", x: 1720, y: 130, width: 340, height: 270 },
  { id: "aegean", title: "Aegean Airlines", caption: "Travel, window of sky", action: "View", x: 2240, y: 110, width: 300, height: 310 },
  { id: "vault", title: "Vault", caption: "3D commerce, unfinished sculpture", action: "View", x: 2760, y: 270, width: 220, height: 340 },
  { id: "parmax", title: "ParmaX & OSINT", caption: "AI & security, wall of eyes", action: "View", x: 3300, y: 110, width: 380, height: 300 },
  { id: "about", title: "About Omar", caption: "Portrait", action: "Meet", x: 3880, y: 110, width: 250, height: 320 },
  { id: "experience", title: "Experience", caption: "Timeline wall", action: "Read", x: 4440, y: 150, width: 500, height: 240 },
  { id: "skills", title: "Skills", caption: "The workbench", action: "Inspect", x: 5020, y: 330, width: 340, height: 280 },
  { id: "articles", title: "Articles", caption: "Reading bench", action: "Browse", x: 5500, y: 350, width: 300, height: 260 },
  { id: "collaborate", title: "Collaborate", caption: "Commission a piece", action: "Talk", x: 5960, y: 320, width: 300, height: 290 },
  { id: "arcade", title: "Snake", caption: "Arcade cabinet", action: "Play", x: 6400, y: 270, width: 180, height: 340 },
];

const PROJECT_IDS: readonly string[] = ["banks", "hertz", "aegean", "vault", "parmax"];

export function isProjectId(id: ExhibitId): id is ProjectId {
  return PROJECT_IDS.includes(id);
}

export function findExhibit(id: string | null | undefined): Exhibit | undefined {
  return EXHIBITS.find((exhibit) => exhibit.id === id);
}
