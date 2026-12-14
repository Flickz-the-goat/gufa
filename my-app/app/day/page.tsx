"use client";

import { useEffect, useState } from "react";

type EventType = "work" | "personal" | "study" | "other";

type DayEvent = {
  id: string;
  name: string;
  type: EventType;
  from: string;
  to: string;
};

type PositionedEvent = {
  event: DayEvent;
  column: number;
  totalColumns: number;
};

const event_types: {
  id: EventType;
  name: string;
  color: string;
}[] = [
  { id: "work", name: "Work", color: "#3B82F6" },
  { id: "personal", name: "Personal", color: "#22C55E" },
  { id: "study", name: "Study", color: "#A855F7" },
  { id: "other", name: "Other", color: "#F97316" },
];

const day_events: DayEvent[] = [
  {
    id: "1",
    name: "Morning Sadhana",
    type: "personal",
    from: "03:00",
    to: "06:00",
  },
  {
    id: "2",
    name: "Workout",
    type: "other",
    from: "06:00",
    to: "6:45",
  },
  {
    id: "3",
    name: "Devi Maryada and chill",
    type: "personal",
    from: "07:00",
    to: "8:30",
 
  },
  {
    id: "4",
    name: "Night Sadhana and sleep",
    type: "personal",
    from: "20:00",
    to: "21:00",
  }, 
  {
    id: "5",
    name: "Work and meals",
    type: "work",
    from: "9:00",
    to: "14:00",
  },  
  {
    id: "6",
    name: "Outside or chilll",
    type: "other",
    from: "14:00",
    to: "15:00",
  },
   {
      id: "7",
      name: "Rest of work",
      type: "other",
      from: "15:00",
      to: "18:00",
    }, 
];

const HOURS = Array.from({ length: 24 }, (_, i) => i);
const HOUR_HEIGHT = 64;
const TIME_COLUMN_WIDTH = 56;

function getMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function formatHour(hour: number) {
  const suffix = hour >= 12 ? "PM" : "AM";
  return `${hour % 12 || 12} ${suffix}`;
}

function formatTime(time: string) {
  const [hour, minute] = time.split(":").map(Number);
  const suffix = hour >= 12 ? "PM" : "AM";

  return `${hour % 12 || 12}:${minute
    .toString()
    .padStart(2, "0")} ${suffix}`;
}

function layoutEvents(events: DayEvent[]): PositionedEvent[] {
  const sorted = [...events].sort(
    (a, b) =>
      getMinutes(a.from) - getMinutes(b.from) ||
      getMinutes(b.to) - getMinutes(a.to)
  );

  const result: PositionedEvent[] = [];

  let group: DayEvent[] = [];
  let groupEnd = -1;

  function processGroup() {
    if (!group.length) return;

    const columns: DayEvent[][] = [];

    for (const event of group) {
      const start = getMinutes(event.from);

      let columnIndex = columns.findIndex((column) => {
        const last = column[column.length - 1];
        return getMinutes(last.to) <= start;
      });

      if (columnIndex === -1) {
        columnIndex = columns.length;
        columns.push([]);
      }

      columns[columnIndex].push(event);

      result.push({
        event,
        column: columnIndex,
        totalColumns: 0,
      });
    }

    for (const item of result) {
      if (group.includes(item.event)) {
        item.totalColumns = columns.length;
      }
    }

    group = [];
    groupEnd = -1;
  }

  for (const event of sorted) {
    const start = getMinutes(event.from);
    const end = getMinutes(event.to);

    if (group.length && start >= groupEnd) {
      processGroup();
    }

    group.push(event);
    groupEnd = Math.max(groupEnd, end);
  }

  processGroup();

  return result;
}

export default function Day() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());

    const interval = setInterval(() => {
      setNow(new Date());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const positionedEvents = layoutEvents(day_events);

  return (
    <section>
      <div className="mx-auto w-full max-w-md space-y-4 px-3 py-3">

        {/* Header */}
        <div>
          <p className="text-xs text-muted-foreground">
            {now?.toLocaleDateString("en-US", {
              weekday: "long",
            }) ?? ""}
          </p>

          <h2 className="text-2xl font-semibold">
            {now?.toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
            }) ?? ""}
          </h2>
        </div>

        {/* Event legend */}
        <div className="flex flex-wrap gap-3">
          {event_types.map((eventType) => (
            <div
              key={eventType.id}
              className="flex items-center gap-1.5 text-[10px] text-muted-foreground"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: eventType.color }}
              />
              {eventType.name}
            </div>
          ))}
        </div>

        {/* Day timeline */}
        <div className="relative">

          {/* Hour lines */}
          {HOURS.map((hour) => (
            <div key={hour} className="flex h-16">
              <div
                className="shrink-0 -translate-y-2 text-[10px] text-gray-300/70"
                style={{ width: TIME_COLUMN_WIDTH }}
              >
                {formatHour(hour)}
              </div>

              <div className="relative flex-1 border-t border-gray-300/50" />
            </div>
          ))}

          {/* Events */}
          {positionedEvents.map(
            ({ event, column, totalColumns }) => {
              const start = getMinutes(event.from);
              const end = getMinutes(event.to);

              const top = (start / 60) * HOUR_HEIGHT;
              const height = ((end - start) / 60) * HOUR_HEIGHT;

              const eventType = event_types.find(
                (item) => item.id === event.type
              )!;

              return (
                <div
                  key={event.id}
                  className="absolute box-border overflow-hidden rounded-md border-l-[3px] px-1 py-0.5"
                  style={{
                    top,
                    height,
                    left: `calc(${TIME_COLUMN_WIDTH}px + (100% - ${TIME_COLUMN_WIDTH}px) * ${column / totalColumns})`,
                    width: `calc((100% - ${TIME_COLUMN_WIDTH}px) * ${1 / totalColumns})`,
                    backgroundColor: `${eventType.color}`,
                    borderLeftColor: eventType.color,
                  }}
                >
                  <p className="truncate text-[11px] font-medium leading-[13px]">
                    {event.name}
                  </p>

                  {height >= 32 && (
                    <p className="truncate text-[9px] leading-[11px] text-muted-foreground">
                      {formatTime(event.from)} – {formatTime(event.to)}
                    </p>
                  )}
                </div>
              );
            }
          )}

          {/* Current time indicator */}
          {now && (
            <div
              className="pointer-events-none absolute right-0 z-10 flex items-center"
              style={{
                left: TIME_COLUMN_WIDTH,
                top:
                  ((now.getHours() * 60 + now.getMinutes()) / 60) *
                  HOUR_HEIGHT,
              }}
            >
              <div className="h-2 w-2 shrink-0 rounded-full bg-red-500" />
              <div className="h-px flex-1 bg-red-500" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

