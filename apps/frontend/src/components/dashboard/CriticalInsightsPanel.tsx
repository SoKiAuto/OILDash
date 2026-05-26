"use client";

interface Props {

  criticalDevices: {

    site: string;

    device: string;

    alarmCount: number;

  }[];

}

export default function
CriticalInsightsPanel({

  criticalDevices

}: Props) {

  return (

    <div
      className="

      h-full

      overflow-hidden

      bg-card

      p-4

      "
    >

      <div
        className="

        text-[10px]
        font-semibold

        tracking-[0.3em]

        text-muted-foreground

        "
      >
        CRITICAL INSIGHTS
      </div>

      <div
        className="

        mt-5

        space-y-3

        "
      >

        {

          criticalDevices
            .slice(0, 6)
            .map((device) => (

              <div
                key={device.device}

                className="

                border
                border-red-500/20

                bg-red-500/5

                p-3

                "
              >

                <div
                  className="

                  flex
                  items-center
                  justify-between

                  "
                >

                  <div>

                    <div
                      className="

                      text-sm
                      font-bold

                      "
                    >
                      {device.device}
                    </div>

                    <div
                      className="

                      mt-1

                      text-xs
                      text-muted-foreground

                      "
                    >
                      {device.site}
                    </div>

                  </div>

                  <div
                    className="

                    text-xl
                    font-black

                    text-red-400

                    "
                  >
                    {device.alarmCount}
                  </div>

                </div>

              </div>

            ))

        }

      </div>

    </div>

  );

}