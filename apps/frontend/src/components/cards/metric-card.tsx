"use client";

import { motion } from "framer-motion";

import {

  IconActivityHeartbeat

} from "@tabler/icons-react";

interface Props {

  title:
    string;

  value:
    number | string;

  danger?:
    boolean;

}

export function MetricCard({

  title,
  value,
  danger

}: Props) {

  const padValue =
    typeof value === "number"
      ? value
          .toString()
          .padStart(2, "0")
      : value;

  return (

    <motion.div

      whileHover={{
        y: -2
      }}

      transition={{
        duration: 0.18
      }}

      className={`
        group
        relative
        overflow-hidden
        border
        bg-surface-2
        p-5
        font-mono
        transition-all
        duration-300

        ${
          danger
            ? `
              border-primary/50
              bg-primary-soft
            `
            : `
              border-border
              hover:border-primary/30
              hover:bg-surface-3
            `
        }
      `}
    >

      {/* STRUCTURE LINES */}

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
        className={`
          absolute
          left-0
          top-0
          h-px
          transition-all
          duration-500

          ${
            danger
              ? "w-full bg-primary/40"
              : "w-0 bg-primary/30 group-hover:w-full"
          }
        `}
      />

      {/* CONTENT */}

      <div
        className="
          relative
          z-10
          flex
          flex-col
          justify-between
          h-full
        "
      >

        {/* TOP */}

        <div
          className="
            flex
            items-start
            justify-between
            gap-4
          "
        >

          <div>

            <div
              className="
                text-[10px]
                font-black
                uppercase
                tracking-[0.18em]
                text-muted
              "
            >

              {title}

            </div>

            <div
              className={`
                mt-3
                text-4xl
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

          {/* ICON */}

          <div
            className={`
              flex
              h-11
              w-11
              items-center
              justify-center
              border
              transition-all
              duration-300

              ${
                danger
                  ? `
                    border-primary/40
                    bg-primary/10
                    text-primary
                  `
                  : `
                    border-border
                    bg-surface-1
                    text-muted
                    group-hover:border-primary/30
                    group-hover:text-primary
                  `
              }
            `}
          >

            <IconActivityHeartbeat
              size={18}
              stroke={2.2}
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
            pt-3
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
              className={`
                h-1.5
                w-1.5

                ${
                  danger
                    ? "bg-primary"
                    : "bg-success"
                }
              `}
            />

            <span
              className="
                text-[9px]
                font-bold
                tracking-[0.14em]
                text-muted
              "
            >

              LIVE_STREAM

            </span>

          </div>

          <div
            className={`
              border
              px-2
              py-1
              text-[8px]
              font-black
              tracking-[0.14em]

              ${
                danger
                  ? `
                    border-primary/40
                    bg-primary/10
                    text-primary
                  `
                  : `
                    border-border
                    bg-surface-1
                    text-muted
                  `
              }
            `}
          >

            {
              danger
                ? "ATTENTION"
                : "NOMINAL"
            }

          </div>

        </div>

      </div>

    </motion.div>

  );

}