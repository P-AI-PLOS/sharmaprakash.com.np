/**
 * "Now" items — what I'm focused on this season.
 * Edit this list to update the homepage NowFocus section. No code change
 * needed.
 */
export interface NowItem {
  iconName: string;
  title: string;
  body: string;
  updated: string;   // free-form, e.g. "May 2026" or "This week"
  href?: string;     // optional link target
}

export const nowItems: NowItem[] = [
  {
    iconName: "ri:calendar-check-line",
    title: "An assistant that runs my week",
    body: "Agents take care of my daily personal and professional chores, on a schedule or on call.",
    updated: "November 2026",
    href: "/homelab/assistant-only-work-calendar-and-inbox/",
  },
  {
    iconName: "ri:terminal-box-line",
    title: "Parallel agent coding",
    body: "Agents in parallel worktrees. Herdr runs the sessions, Pi writes the code, Browse and Cua drive the browser and desktop.",
    updated: "November 2026",
    href: "/ai/same-task-five-agent-harnesses/",
  },
  {
    iconName: "ri:cpu-line",
    title: "AI on my own hardware",
    body: "Local models on a shared endpoint at home, compared on real tasks. Alongside the music and chat I host myself.",
    updated: "November 2026",
    href: "/series/running-ai-yourself/",
  },
];
