"use client";

import Link from "next/link";

import { motion } from "framer-motion";

import {

  IconCpu,
  IconAlertTriangle,
  IconServerBolt,
  IconArrowRight,
  IconPlugConnected

} from "@tabler/icons-react";

import {

  DeviceStatusChip

} from "./device-status-chip";

import {

  DeviceSummary

} from "@/types/device";

interface Props {

  device:
    DeviceSummary;

}

export function DeviceGridCard({

  device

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

            <IconCpu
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

              INDUSTRIAL_NODE

            </div>

            <h2
              className="
                mt-1
                text-lg
                font-black
                tracking-[0.08em]
              "
            >

              {device.name ||
                "ACM4000"}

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

              SITE //
              {" "}
              {device.siteName}

            </div>

          </div>

        </div>

        <DeviceStatusChip
          online={device.online}
        />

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
            <IconPlugConnected
              size={14}
            />
          }
          label="IO_CHANNELS"
          value={
            String(
              device.ioChannels || 48
            )
          }
        />

        <Stat
          icon={
            <IconAlertTriangle
              size={14}
            />
          }
          label="ALARMS"
          value={
            String(
              device.activeAlarms || 0
            ).padStart(2, "0")
          }
          danger={
            (device.activeAlarms || 0) > 0
          }
        />

      </div>

      {/* RUNTIME */}

      <div
        className="
          mt-5
          border
          border-border
          bg-surface-1
          p-4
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
                text-[9px]
                font-black
                tracking-[0.14em]
                text-muted
              "
            >

              RUNTIME_STATE

            </div>

            <div
              className="
                mt-2
                text-sm
                font-black
                tracking-[0.12em]
                text-success
              "
            >

              TELEMETRY_ACTIVE

            </div>

          </div>

          <IconServerBolt
            size={20}
            className="
              text-primary
            "
          />

        </div>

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

            LAST_COMMUNICATION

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

            {
              device.lastCommunication ||
              "LIVE_NOW"
            }

          </div>

        </div>

        <Link
          href={`/devices/${device.id}`}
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

          OPEN_DEVICE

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
    string;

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

        {value}

      </div>

    </div>

  );

}