"use client";

import {

  Activity,
  AlertTriangle,
  Cpu,
  Database,
  Globe,
  ShieldAlert

} from "lucide-react";

interface Props {

  title: string;

  value: number;

  status?:
    | "default"
    | "success"
    | "danger"
    | "warning"
    | "info";

}

export default function GlobalKPICard({

  title,

  value,

  status = "default"

}: Props) {

  const styles = {

    default: {

      glow:
        "shadow-white/5",

      border:
        "border-border",

      value:
        "text-foreground",

      icon:
        "text-muted-foreground"

    },

    success: {

      glow:
        "shadow-green-500/20",

      border:
        "border-green-500/30",

      value:
        "text-green-400",

      icon:
        "text-green-400"

    },

    danger: {

      glow:
        "shadow-red-500/20",

      border:
        "border-red-500/30",

      value:
        "text-red-400",

      icon:
        "text-red-400"

    },

    warning: {

      glow:
        "shadow-orange-500/20",

      border:
        "border-orange-500/30",

      value:
        "text-orange-400",

      icon:
        "text-orange-400"

    },

    info: {

      glow:
        "shadow-cyan-500/20",

      border:
        "border-cyan-500/30",

      value:
        "text-cyan-400",

      icon:
        "text-cyan-400"

    }

  };

  const s =
    styles[status];

  const Icon = (() => {

    switch (title.toLowerCase()) {

      case "sites":
        return Globe;

      case "devices":
        return Cpu;

      case "online":
        return Activity;

      case "alarms":
        return AlertTriangle;

      case "faults":
        return ShieldAlert;

      case "tags":
        return Database;

      default:
        return Activity;

    }

  })();

  return (

    <div
      className={`

      relative

      overflow-hidden

      border

      bg-card/80

      px-5
      py-4

      backdrop-blur-xl

      transition-all
      duration-300

      hover:scale-[1.02]

      hover:shadow-2xl

      ${s.border}
      ${s.glow}

      `}
    >

      {/* GRID OVERLAY */}

      <div
        className="

        absolute
        inset-0

        opacity-[0.03]

        "
      />

      {/* TOP */}

      <div
        className="

        flex
        items-start
        justify-between

        "
      >

        <div>

          <div
            className="

            text-[10px]

            font-semibold

            uppercase

            tracking-[0.35em]

            text-muted-foreground

            "
          >

            {title}

          </div>

          <div
            className={`

            mt-3

            text-5xl
            font-black

            tracking-tight

            ${s.value}

            `}
          >

            {value}

          </div>

        </div>

        {/* ICON */}

        <div
          className="

          relative

          "
        >

          {/* GLOW */}

          <div
            className={`

            absolute
            inset-0

            blur-xl

            opacity-40

            ${s.value}

            `}
          />

          <Icon
            size={24}
            className={s.icon}
          />

        </div>

      </div>

      {/* STATUS BAR */}

      <div
        className="

        mt-4

        h-[3px]
        w-full

        overflow-hidden

        rounded-full

        bg-white/5

        "
      >

        <div
          className={`

          h-full
          w-[70%]

          rounded-full

          ${

            status === "success"

              ? "bg-green-500"

              : status === "danger"

              ? "bg-red-500"

              : status === "warning"

              ? "bg-orange-500"

              : status === "info"

              ? "bg-cyan-500"

              : "bg-white/30"

          }

          `}
        />

      </div>

    </div>

  );

}