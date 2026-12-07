export type WatchlistItem = {
  cartoonId: number;
  cartoonName: string;
  status: WatchStatus;
  posterUrl: string | null;
  rating: number | null;
  nostalgiaRating: number | null;
  notes: string | null;
};

export type WatchStatus =
  | "PlanToWatch"
  | "Watching"
  | "Completed"
  | "OnHold"
  | "Dropped";

export type UpdateWatchlistRequest = {
  status: WatchStatus | null;
  nostalgiaRating: number | null;
  rating: number | null;
  notes: string | null;
};
