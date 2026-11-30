import type { WatchStatus } from './types';

export const watchStatusLabels: Record<WatchStatus, string> = {
  PlanToWatch: 'Plan to Watch',
  OnHold: 'On Hold',
  Dropped: 'Dropped',
  Watching: 'Watching',
  Completed: 'Completed',
};
