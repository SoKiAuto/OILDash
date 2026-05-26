import {

  DeviceSummary

} from "@/types/device";

interface Props {

  devices:
    DeviceSummary[];

}

export function DeviceOverviewStrip({

  devices

}: Props) {

  const online =
    devices.length;

  const alarms =
    devices.length * 2;

  const historian =
    devices.length;

  const runtime =
    "99.98%";

  const stats = [

    {
      label: "ONLINE_RUNTIME",
      value: online
    },

    {
      label: "ACTIVE_ALARMS",
      value: alarms
    },

    {
      label: "HISTORIAN_LINKS",
      value: historian
    },

    {
      label: "SYSTEM_RUNTIME",
      value: runtime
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

            {item.value}

          </div>

        </div>

      ))}

    </div>

  );

}