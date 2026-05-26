import {

  getGlobalDashboard

} from "@/services/api/dashboard.api";

import {

  DeviceOverviewStrip

} from "@/components/devices/device-overview-strip";

import {

  DeviceGridCard

} from "@/components/devices/device-grid-card";


import {

  SiteSummary

} from "@/types/dashboard";

import {

  DeviceSummary

} from "@/types/device";


export default async function DevicesPage() {

  const data =
    await getGlobalDashboard();

const devices: DeviceSummary[] =
  data.sites.flatMap(
    (site: SiteSummary) =>

      (site.devices || []).map(
        (device: DeviceSummary) => ({

          ...device,

          siteName:
            site.name

        }))
  );

  return (

    <div
      className="
        min-h-full
        bg-background
        p-8
        font-mono
      "
    >

      <div
        className="
          mx-auto
          max-w-[1800px]
          space-y-8
        "
      >

        {/* HEADER */}

        <div
          className="
            flex
            items-end
            justify-between
            border-b
            border-border/60
            pb-5
          "
        >

          <div>

            <div
              className="
                text-[10px]
                font-black
                tracking-[0.28em]
                text-primary
              "
            >

              DEVICE_RUNTIME_OPERATIONS

            </div>

            <h1
              className="
                mt-2
                text-3xl
                font-black
                tracking-tight
              "
            >

              DEVICE MATRIX

            </h1>

            <p
              className="
                mt-3
                max-w-2xl
                text-xs
                uppercase
                tracking-[0.14em]
                text-muted
              "
            >

              Real-time operational telemetry,
              compressor monitoring,
              industrial IO diagnostics,
              and runtime analytics.

            </p>

          </div>

          <div
            className="
              border
              border-border
              bg-surface-1
              px-4
              py-3
            "
          >

            <div
              className="
                text-[9px]
                font-black
                tracking-[0.16em]
                text-muted
              "
            >

              TOTAL_DEVICES

            </div>

            <div
              className="
                mt-2
                text-2xl
                font-black
                tracking-tight
              "
            >

              {String(devices.length)
                .padStart(2, "0")
              }

            </div>

          </div>

        </div>

        {/* OVERVIEW */}

        <DeviceOverviewStrip
          devices={devices}
        />

        {/* GRID */}

        <div
          className="
            grid
            gap-6
            md:grid-cols-2
            xl:grid-cols-3
            2xl:grid-cols-4
          "
        >

          {devices.map(
            (
              device: DeviceSummary,
              index: number
            ) => (

              <DeviceGridCard
                key={index}
                device={device}
              />

            )
          )}

        </div>

      </div>

    </div>

  );

}