export interface PracticeStep {
  name: string;
  action: string;
  count?: number | null;
  timers?: number | null;
  compass?: boolean;
  yt_link?: string;
  mantra?: string;
}

export interface Practice {
  id: string;
  name: string;
  listName?: string;
  desc: string;
  steps: PracticeStep[];
}
