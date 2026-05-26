"use client";

import {
  Activity,
  Globe,
  Wifi,
  ShieldCheck
} from "lucide-react";

import {
  Site
} from "@/types/site";

import {
  useDashboardStore
} from "@/store/dashboard.store";

interface Props {
  sites: Site[];
}

export default function
SiteStatusPanel({

  sites

}: Props) {

  const {

    selectedSiteId

  } = useDashboardStore();

  const selectedSite =
    sites.find(

      (x) =>
        x.id ===
        selectedSiteId

    );

  const site =
    selectedSite ||
    null;

  return (

    <div
      className="

      flex
      h-full
      flex-col

      justify-between

      bg-card

      p-4

      "
    >

      {/* HEADER */}

      <div>

        <div
          className="

          text-[10px]
          font-semibold

          tracking-[0.3em]

          text-muted-foreground

          "
        >
          SITE STATUS
        </div>

        <div
          className="

          mt-4

          text-2xl
          font-black

          "
        >

          {

            site?.code ||

            "Central"

          }

        </div>

        <div
          className="

          mt-1

          text-sm
          text-muted-foreground

          "
        >
          {

            site?.name ||

            "Industrial Monitoring Network"

          }
        </div>

      </div>

      {/* STATUS BLOCKS */}

      <div
        className="

        mt-6

        space-y-4

        "
      >

        <StatusRow
          icon={<Activity size={15} />}
          label="Health Score"
          value={`${site?.healthScore || 98}%`}
          color="text-cyan-400"
        />

        <StatusRow
          icon={<Globe size={15} />}
          label="Region"
          value={site?.region || "ALL"}
          color="text-emerald-400"
        />

        <StatusRow
          icon={<Wifi size={15} />}
          label="Network"
          value="CONNECTED"
          color="text-green-400"
        />

        {/* <StatusRow
          icon={<ShieldCheck size={15} />}
          label="Protocol"
          value="WEBSOCKET"
          color="text-orange-400"
        /> */}

      </div>

      {/* FOOTER */}

      <div
        className="

        mt-6

        border-t
        border-border

        pt-3

        "
      >

        <div
          className="

          flex
          items-center
          justify-between

          text-xs

          "
        >

          <span
            className="
            text-muted-foreground
            "
          >
            LIVE STATUS
          </span>

          <span
            className="

            flex
            items-center
            gap-2

            text-green-400

            "
          >

            <span
              className="

              h-2
              w-2

              rounded-full
              bg-green-400

              animate-pulse

              "
            />

            ACTIVE

          </span>

        </div>

      </div>

    </div>

  );

}

function StatusRow({

  icon,
  label,
  value,
  color

}: {

  icon: React.ReactNode;

  label: string;

  value: string;

  color: string;

}) {

  return (

    <div
      className="

      flex
      items-center
      justify-between

      border-b
      border-border/60

      pb-3

      "
    >

      <div
        className="

        flex
        items-center
        gap-2

        text-muted-foreground

        "
      >

        {icon}

        <span
          className="
          text-xs
          "
        >
          {label}
        </span>

      </div>

      <div
        className={`

        text-sm
        font-bold

        ${color}

        `}
      >
        {value}
      </div>

    </div>

  );

}