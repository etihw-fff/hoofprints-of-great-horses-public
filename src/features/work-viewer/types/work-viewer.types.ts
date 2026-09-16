import type { Work } from "@/types/playlist-types";

export type WorkViewerItem = Pick<Work, "id" | "title">;

export type WorkMediaPhase = "lighting" | "main" | "loop" | "exit";
