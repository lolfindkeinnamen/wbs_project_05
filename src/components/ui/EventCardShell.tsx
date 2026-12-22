// Event card design: display only, no navigation or data fetching.
//
// Props (straight from an API event): title, description, date, location.
// To make the card clickable, wrap it in your link; hover and keyboard
// focus on that link make the card glow.
//
// Suggested list layout around the cards:
//   className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"

const dayFormat = new Intl.DateTimeFormat("de-DE", { day: "2-digit" });
const monthFormat = new Intl.DateTimeFormat("de-DE", { month: "short" });
const timeFormat = new Intl.DateTimeFormat("de-DE", { hour: "2-digit", minute: "2-digit" });

type DateBadgeT = {
    date: Date
};

function DateBadge({ date }:DateBadgeT) {
  return (
    <div className="neon-border rounded-box flex w-16 shrink-0 flex-col items-center py-2 text-center">
      <span className="font-display neon-text text-2xl leading-none font-bold">{dayFormat.format(date)}</span>
      <span className="text-primary mt-1 text-xs font-semibold tracking-widest uppercase">
        {monthFormat.format(date).replace(".", "")}
      </span>
    </div>
  );
}

type EventCardShellT = {
    title: string,
    description: string | null,
    date: string,
    location: string,
};

export default function EventCardShell({ title, description, date, location }: EventCardShellT) {
  const parsed = date ? new Date(date) : null;
  const hasDate = parsed && !Number.isNaN(parsed.getTime());

  return (
    <article className="card glass glow-hover h-full">
      <div className="card-body gap-3">
        <div className="flex items-start gap-4">
          {hasDate && <DateBadge date={parsed} />}
          <div className="min-w-0">
            <h2 className="card-title text-lg leading-snug break-words">{title}</h2>
            <p className="text-base-content/70 mt-1 flex flex-wrap items-center gap-x-2 text-sm">
              {hasDate && <span>{timeFormat.format(parsed)} Uhr</span>}
              {hasDate && location && <span aria-hidden="true">·</span>}
              {location && (
                <span className="inline-flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-secondary size-4 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span className="break-words">{location}</span>
                </span>
              )}
            </p>
          </div>
        </div>
        {description && <p className="text-base-content/80 line-clamp-3 text-sm">{description}</p>}
      </div>
    </article>
  );
}
