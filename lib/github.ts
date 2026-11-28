export const githubUser = "ShubhSam7";

export type ContributionDay = { date: string; level: 0 | 1 | 2 | 3 | 4; count: number };
export type Contributions = { total: number; weeks: (ContributionDay | null)[][] };

// Reads the public contribution calendar GitHub renders on profile pages. Runs on the server and is cached for a day,
// so visitors never call GitHub and no token is needed. Returns null when GitHub can't be reached or the markup changes.
export async function getContributions(user = githubUser): Promise<Contributions | null> {
  try {
    const response = await fetch(`https://github.com/users/${user}/contributions`, { next: { revalidate: 86400 } });
    if (!response.ok) return null;
    const html = await response.text();

    // Tooltips hold the per-day counts ("3 contributions on May 2nd." / "No contributions on ...").
    const counts = new Map<string, number>();
    for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>([^<]*)</g)) {
      const match = text.match(/^(\d+) contribution/);
      counts.set(id, match ? Number(match[1]) : 0);
    }

    // Cells are named contribution-day-component-<weekday>-<week>.
    const weeks: (ContributionDay | null)[][] = [];
    for (const [cell] of html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)) {
      const date = cell.match(/data-date="([^"]+)"/)?.[1];
      const id = cell.match(/id="(contribution-day-component-(\d+)-(\d+))"/);
      const level = Number(cell.match(/data-level="(\d)"/)?.[1] ?? 0);
      if (!date || !id) continue;
      const weekday = Number(id[2]), week = Number(id[3]);
      weeks[week] ??= Array(7).fill(null);
      weeks[week][weekday] = { date, level: Math.min(4, Math.max(0, level)) as ContributionDay["level"], count: counts.get(id[1]) ?? 0 };
    }
    if (weeks.length === 0) return null;

    const totalText = html.match(/id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contribution/)?.[1];
    const total = totalText ? Number(totalText.replace(/,/g, "")) : weeks.flat().reduce((sum, day) => sum + (day?.count ?? 0), 0);
    return { total, weeks: Array.from(weeks, week => week ?? Array(7).fill(null)) };
  } catch {
    return null;
  }
}
