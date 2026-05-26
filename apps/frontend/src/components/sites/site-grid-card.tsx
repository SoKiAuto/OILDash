"use client";

import Link from "next/link";

import { motion } from "framer-motion";

import {

  IconBuildingFactory2,
  IconCpu,
  IconAlertTriangle,
  IconArrowRight

} from "@tabler/icons-react";

import {

  SiteSummary

} from "@/types/dashboard";

import {

  SiteStatusChip

} from "./site-status-chip";

interface Props {

  site:
    SiteSummary;

}

export function SiteGridCard({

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
        transition-all
        duration-300
        hover:border-primary/40
        hover:bg-surface-3
      "
    >

      {/* TECH LINES */}

      <div
        className="
          absolute
          left-0
          top-0
          h-full
          w-px
          bg-primary/50
        "
      />

      <div
        className="
          absolute
          left-0
          top-0
          h-px
          w-0
          bg-primary/40
          transition-all
          duration-500
          group-hover:w-full
        "
      />

      {/* HEADER */}

      <div
        className="
          flex
          items-start
          justify-between
          gap-4
        "
      >

        <div
          className="
            flex
            gap-4
          "
        >

          <div
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              border
              border-border
              bg-surface-1
              text-primary
            "
          >

            <IconBuildingFactory2
              size={26}
            />

          </div>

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

            <h2
              className="
                mt-1
                text-lg
                font-black
                tracking-[0.08em]
              "
            >

              {site.name}

            </h2>

            <div
              className="
                mt-1
                text-[10px]
                font-bold
                tracking-[0.14em]
                text-muted
              "
            >

              SITE_CODE //
              {" "}
              {site.code}

            </div>

          </div>

        </div>

        <SiteStatusChip />

      </div>

      {/* STATS */}

      <div
        className="
          mt-8
          grid
          grid-cols-2
          gap-3
        "
      >

        <Stat
          icon={
            <IconCpu size={14} />
          }
          label="DEVICES"
          value={site.totalDevices}
        />

        <Stat
          icon={
            <IconAlertTriangle
              size={14}
            />
          }
          label="ALARMS"
          value={site.activeAlarms}
          danger
        />

      </div>

      {/* FOOTER */}

      <div
        className="
          mt-6
          flex
          items-center
          justify-between
          border-t
          border-border/60
          pt-4
        "
      >

        <div>

          <div
            className="
              text-[8px]
              font-bold
              tracking-[0.16em]
              text-muted
            "
          >

            TELEMETRY_LINK

          </div>

          <div
            className="
              mt-1
              text-[10px]
              font-black
              tracking-[0.14em]
              text-success
            "
          >

            ACTIVE_RUNTIME

          </div>

        </div>

        <Link
          href={`/sites/${site.id}`}
          className="
            flex
            items-center
            gap-2
            border
            border-border
            bg-surface-1
            px-3
            py-2
            text-[10px]
            font-black
            tracking-[0.14em]
            transition-all
            duration-300
            hover:border-primary/40
            hover:text-primary
          "
        >

          OPEN_SITE

          <IconArrowRight
            size={12}
          />

        </Link>

      </div>

    </motion.div>

  );

}

interface StatProps {

  icon:
    React.ReactNode;

  label:
    string;

  value:
    number | string;

  danger?:
    boolean;

}

function Stat({

  icon,
  label,
  value,
  danger

}: StatProps) {

  return (

    <div
      className="
        border
        border-border
        bg-surface-1
        p-3
      "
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

          ${
            danger
              ? "text-primary"
              : "text-foreground"
          }
        `}
      >

        {String(value)
          .padStart(2, "0")
        }

      </div>

    </div>

  );

}