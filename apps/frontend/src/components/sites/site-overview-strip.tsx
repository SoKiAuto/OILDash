interface Props {

  data: any;

}

export function SiteOverviewStrip({

  data

}: Props) {

  const stats = [

    {
      label: "ONLINE_DEVICES",
      value: data.onlineDevices
    },

    {
      label: "ACTIVE_ALARMS",
      value: data.activeAlarms
    },

    {
      label: "CRITICAL_FAULTS",
      value: data.criticalAlarms
    },

    {
      label: "TOTAL_DEVICES",
      value: data.totalDevices
    }

  ];

  return (

    <div
      className="
        grid
        gap-4
        md:grid-cols-2
        xl:grid-cols-4
      "
    >

      {stats.map((item) => (

        <div
          key={item.label}
          className="
            border
            border-border
            bg-surface-2
            p-5
          "
        >

          <div
            className="
              text-[10px]
              font-black
              tracking-[0.16em]
              text-muted
            "
          >

            {item.label}

          </div>

          <div
            className="
              mt-3
              text-3xl
              font-black
              tracking-tight
            "
          >

            {String(item.value)
              .padStart(2, "0")
            }

          </div>

        </div>

      ))}

    </div>

  );

}