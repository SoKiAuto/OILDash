"use client";

import {

  useEffect,
  useState

} from "react";

import {

  AlertTriangle,
  ShieldAlert,
  Info

} from "lucide-react";

import {

  useDashboardStore

} from "@/store/dashboard.store";

interface EventItem {

  id: string;

  message: string;

  severity: string;

  type: string;

  deviceId: string;

  deviceName?: string;

  siteName?: string;

  timestamp: string;

}

export default function
RecentEventsPanel() {

  const [

    events,
    setEvents

  ] = useState<EventItem[]>([]);

  const {

    selectedSiteId

  } = useDashboardStore();

  useEffect(() => {

    const loadEvents = async () => {

      try {

        const url =

          selectedSiteId

            ?

            `http://localhost:4100/events/site/${selectedSiteId}`

            :

            "http://localhost:4100/events";

        const res =
          await fetch(url, {

            cache: "no-store"

          });

        const data =
          await res.json();

        setEvents(
          data.slice(0, 4)
        );

      }

      catch (err) {

        console.error(
          "Failed to load events",
          err
        );

      }

    };

    loadEvents();

    const interval = setInterval(
      loadEvents,
      5000
    );

    return () =>
      clearInterval(interval);

  }, [selectedSiteId]);

  const getColor = (
    severity: string
  ) => {

    switch (severity) {

      case "high":

        return `

          text-danger
          border-danger-border
          bg-danger-soft

        `;

      case "low":

        return `

          text-warning
          border-warning-border
          bg-warning-soft

        `;

      case "cleared":

        return `

          text-success
          border-success-border
          bg-success-soft

        `;

      default:

        return `

          text-foreground
          border-border
          bg-surface-1

        `;

    }

  };

  const getIcon = (
    type: string
  ) => {

    switch (type) {

      case "alarm":

        return (
          <AlertTriangle size={14} />
        );

      case "fault":

        return (
          <ShieldAlert size={14} />
        );

      default:

        return (
          <Info size={14} />
        );

    }

  };

  return (

    <div
      className="

      flex
      h-full
      items-center
      gap-3

      overflow-hidden

      px-3

      "
    >

      {events.map((event) => (

        <div
          key={event.id}

          className={`

          flex
          min-w-[360px]

          items-center
          gap-3

          border

          px-3
          py-2

          backdrop-blur-xl

          transition-all

          hover:scale-[1.01]

          ${getColor(
            event.severity
          )}

          `}
        >

          <div>

            {getIcon(
              event.type
            )}

          </div>

          <div
            className="

            flex-1
            overflow-hidden

            "
          >

            <div
              className="

              truncate

              text-[12px]
              font-semibold
              text-foreground

              "
            >

              {event.message}

            </div>

            <div
              className="

              mt-1

              flex
              items-center
              gap-2

              text-[10px]

              text-muted

              "
            >

              <span>

                {

                  event.deviceName ||

                  event.deviceId

                }

                {

                  event.siteName &&

                  ` • ${event.siteName}`

                }

              </span>

              <span>
                •
              </span>

              <span>

                {

                  new Date(
                    event.timestamp
                  ).toLocaleTimeString()

                }

              </span>

            </div>

          </div>

        </div>

      ))}

    </div>

  );

}