"use client";

import { motion } from "framer-motion";

import {

  IconBuildingFactory2,
  IconCpu,
  IconAlertTriangle,
  IconBolt

} from "@tabler/icons-react";

import {

  SiteSummary

} from "@/types/dashboard";

interface Props {

  site:
    SiteSummary;

}

export function SiteCard({

  site

}: Props) {

  return (

    <motion.div

      whileHover={{
        y: -2
      }}

      transition={{
        duration: 0.18
      }}

      className="
        group
        relative
        overflow-hidden
        border
        border-border
        bg-surface-2
        p-6
        font-mono
        transition-all
        duration-300
        hover:border-primary/30
        hover:bg-surface-3
      "
    >

      {/* STRUCTURE */}

      <div
        className="
          absolute
          left-0
          top-0
          h-full
          w-px
          bg-primary/40
        "
      />

      <div
        className="
          absolute
          left-0
          top-0
          h-px
          w-0
          bg-primary/30
          transition-all
          duration-500
          group-hover:w-full
        "
      />

      {/* HEADER */}

      <div
        className="
          relative
          z-10
          flex
          items-start
          justify-between
          gap-4
        "
      >

        <div
          className="
            flex
            items-center
            gap-4
          "
        >

          {/* ICON */}

          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              border
              border-border
              bg-surface-1
              text-primary
              transition-all
              duration-300
              group-hover:border-primary/30
            "
          >

            <IconBuildingFactory2
              size={22}
              stroke={1.7}
            />

          </div>

          {/* TEXT */}

          <div>

            <div
              className="
                text-[10px]
                font-black
                tracking-[0.18em]
                text-muted
              "
            >

              FIELD_SITE

            </div>

            <h3
              className="
                mt-1
                max-w-[180px]
                truncate
                text-lg
                font-black
                tracking-[0.06em]
              "
            >

              {site.name}

            </h3>

            <div
              className="
                mt-1
                text-[10px]
                font-bold
                tracking-[0.14em]
                text-muted
              "
            >

              LOC_CODE //
              {" "}
              {site.code || "UNKNOWN"}

            </div>

          </div>

        </div>

        {/* STATUS */}

        <div
          className="
            flex
            items-center
            gap-1.5
            border
            border-success/30
            bg-success/10
            px-2
            py-1
            text-[8px]
            font-black
            tracking-[0.16em]
            text-success
          "
        >

          <IconBolt
            size={10}
          />

          LINK_OK

        </div>

      </div>

      {/* STATS */}

      <div
        className="
          relative
          z-10
          mt-7
          grid
          grid-cols-2
          gap-3
        "
      >

        <MiniStat
          icon={
            <IconCpu size={14} />
          }
          label="DEVICES"
          value={site.totalDevices}
        />

        <MiniStat
          icon={
            <IconAlertTriangle
              size={14}
            />
          }
          label="ALARMS"
          value={site.activeAlarms}
          danger={site.activeAlarms > 0}
        />

      </div>

      {/* FOOTER */}

      <div
        className="
          mt-5
          flex
          items-center
          justify-between
          border-t
          border-border/60
          pt-3
        "
      >

        <div
          className="
            text-[8px]
            font-bold
            tracking-[0.14em]
            text-muted
          "
        >

          SECURE_TELEMETRY_MATRIX

        </div>

        <div
          className="
            text-[8px]
            font-black
            tracking-[0.14em]
            text-primary
          "
        >

          ACTIVE

        </div>

      </div>

    </motion.div>

  );

}

interface MiniStatProps {

  icon:
    React.ReactNode;

  label:
    string;

  value:
    number | string;

  danger?:
    boolean;

}

function MiniStat({

  icon,
  label,
  value,
  danger

}: MiniStatProps) {

  const padValue =
    typeof value === "number"
      ? value
          .toString()
          .padStart(2, "0")
      : value;

  return (

    <div
      className={`
        border
        p-3
        transition-colors
        duration-300

        ${
          danger
            ? `
              border-primary/40
              bg-primary/5
            `
            : `
              border-border
              bg-surface-1
            `
        }
      `}
    >

      <div
        className="
          flex
          items-center
          gap-2
        "
      >

        <div
          className={
            danger
              ? "text-primary"
              : "text-muted"
          }
        >

          {icon}

        </div>

        <span
          className="
            text-[9px]
            font-bold
            tracking-[0.14em]
            text-muted
          "
        >

          {label}

        </span>

      </div>

      <div
        className={`
          mt-3
          text-2xl
          font-black
          tracking-tight

          ${
            danger
              ? "text-primary"
              : "text-foreground"
          }
        `}
      >

        {padValue}

      </div>

    </div>

  );

}