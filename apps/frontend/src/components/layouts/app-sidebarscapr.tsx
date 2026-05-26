"use client";

import Link from "next/link";

import {
  IconLayoutDashboard,
  IconBellRinging,
  IconChartBar,
  IconSettings,
  IconBuildingFactory2,
  IconCpu,
  IconChevronDown
} from "@tabler/icons-react";

import {
  mockSites
} from "@/data/mock-sites";

export function AppSidebar() {

  return (

    <aside
      className="
        flex
        w-80
        flex-col
        border-r
        border-zinc-800
        bg-[#111111]
        text-zinc-200
      "
    >

      {/* HEADER */}

      <div
        className="
          border-b
          border-zinc-800
          px-6
          py-5
        "
      >

        <div
          className="
            flex
            items-center
            gap-3
          "
        >

          <div
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              bg-red-500/20
              text-red-500
            "
          >

            <IconBuildingFactory2
              size={24}
            />

          </div>

          <div>

            <h1
              className="
                text-xl
                font-bold
                tracking-wide
              "
            >

              OILDash

            </h1>

            <p
              className="
                text-xs
                text-zinc-500
              "
            >

              Industrial SCADA

            </p>

          </div>

        </div>

      </div>

      {/* MAIN NAV */}

      <div
        className="
          border-b
          border-zinc-800
          p-4
          space-y-2
        "
      >

        <SidebarItem
          icon={
            <IconLayoutDashboard
              size={20}
            />
          }
          label="Overview"
        />

        <SidebarItem
          icon={
            <IconBellRinging
              size={20}
            />
          }
          label="Alarms"
        />

        <SidebarItem
          icon={
            <IconChartBar
              size={20}
            />
          }
          label="Analytics"
        />

        <SidebarItem
          icon={
            <IconSettings
              size={20}
            />
          }
          label="Settings"
        />

      </div>

      {/* SITE TREE */}

      <div
        className="
          flex-1
          overflow-auto
          p-4
        "
      >

        <div
          className="
            mb-4
            text-xs
            font-semibold
            uppercase
            tracking-wider
            text-zinc-500
          "
        >

          Sites & Devices

        </div>

        <div
          className="
            space-y-4
          "
        >

          {mockSites.map(
            (site) => (

              <div
                key={site.id}
              >

                {/* SITE */}

                <div
                  className="
                    flex
                    items-center
                    gap-2
                    rounded-lg
                    px-3
                    py-2
                    text-sm
                    font-medium
                    hover:bg-zinc-900
                  "
                >

                  <IconChevronDown
                    size={16}
                  />

                  <div
                    className="
                      h-2
                      w-2
                      rounded-full
                      bg-orange-500
                    "
                  />

                  {site.name}

                </div>

                {/* DEVICES */}

                <div
                  className="
                    ml-6
                    mt-2
                    space-y-1
                  "
                >

                  {site.devices.map(
                    (device) => (

                      <Link
                        key={device.id}
                        href={`/device/${device.id}`}
                        className="
                          flex
                          items-center
                          justify-between
                          rounded-lg
                          px-3
                          py-2
                          text-sm
                          text-zinc-400
                          transition-all
                          hover:bg-zinc-900
                          hover:text-white
                        "
                      >

                        <div
                          className="
                            flex
                            items-center
                            gap-2
                          "
                        >

                          <IconCpu
                            size={16}
                          />

                          {device.name}

                        </div>

                        <div
                          className={`
                            h-2
                            w-2
                            rounded-full
                            ${
                              device.alarm
                                ? "bg-red-500"
                                : device.online
                                ? "bg-green-500"
                                : "bg-zinc-600"
                            }
                          `}
                        />

                      </Link>

                    )
                  )}

                </div>

              </div>

            )
          )}

        </div>

      </div>

      {/* FOOTER */}

      <div
        className="
          border-t
          border-zinc-800
          p-4
        "
      >

        <div
          className="
            rounded-xl
            border
            border-green-500/20
            bg-green-500/10
            p-4
          "
        >

          <div
            className="
              text-sm
              font-semibold
              text-green-400
            "
          >

            SCADA Healthy

          </div>

          <div
            className="
              mt-1
              text-xs
              text-zinc-500
            "
          >

            All realtime services operational

          </div>

        </div>

      </div>

    </aside>

  );

}

function SidebarItem({

  icon,
  label

}: {

  icon:
    React.ReactNode;

  label: string;

}) {

  return (

    <button
      className="
        flex
        w-full
        items-center
        gap-3
        rounded-xl
        px-4
        py-3
        text-sm
        font-medium
        text-zinc-300
        transition-all
        hover:bg-zinc-900
        hover:text-white
      "
    >

      {icon}

      {label}

    </button>

  );

}