import type { Contributions } from "@/lib/github";

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function ContributionGraph({ data, user }: { data: Contributions; user: string }) {
  // Label a column when its first day starts a new month, skipping labels that would crowd the previous one.
  const labels: (string | null)[] = [];
  let lastMonth = -1, lastLabelWeek = -3;
  data.weeks.forEach((week, index) => {
    const first = week.find(Boolean);
    const month = first ? new Date(`${first.date}T00:00:00Z`).getUTCMonth() : lastMonth;
    const isNewMonth = month !== lastMonth;
    lastMonth = month;
    const show = isNewMonth && index - lastLabelWeek >= 3;
    if (show) lastLabelWeek = index;
    labels.push(show ? monthNames[month] : null);
  });
  // Like GitHub, drop a first month that only covers a week or two so the next month's label can show.
  const firstWeekOfMonth = (i: number) => new Date(`${data.weeks[i].find(Boolean)?.date}T00:00:00Z`).getUTCMonth();
  if (labels[0]) {
    const nextMonthWeek = data.weeks.findIndex((week, i) => i > 0 && week.find(Boolean) && firstWeekOfMonth(i) !== firstWeekOfMonth(0));
    if (nextMonthWeek > 0 && nextMonthWeek < 3) { labels[0] = null; labels[nextMonthWeek] = monthNames[firstWeekOfMonth(nextMonthWeek)]; }
  }

  return <figure className="contrib" aria-label={`${data.total} GitHub contributions in the last year`}>
    <a className="contrib-scroll" href={`https://github.com/${user}`} target="_blank" rel="noopener noreferrer" aria-label={`GitHub profile: ${user} (opens in a new tab)`}>
      <div className="contrib-months" aria-hidden="true" style={{ gridTemplateColumns: `repeat(${data.weeks.length}, var(--cell))` }}>
        {labels.map((label, i) => <span key={i}>{label}</span>)}
      </div>
      <div className="contrib-grid" aria-hidden="true" style={{ gridTemplateColumns: `repeat(${data.weeks.length}, var(--cell))` }}>
        {data.weeks.map((week, w) => week.map((day, d) => <i key={`${w}-${d}`} className={day ? `l${day.level}` : "empty"} style={{ gridColumn: w + 1, gridRow: d + 1 }}
          title={day ? `${day.count === 0 ? "No" : day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}` : undefined} />))}
      </div>
    </a>
    <figcaption>
      <span>{data.total.toLocaleString("en-US")} contributions in the last year</span>
      <span className="contrib-legend" aria-hidden="true">Less <i className="l1" /><i className="l2" /><i className="l3" /><i className="l4" /> More</span>
    </figcaption>
  </figure>;
}
