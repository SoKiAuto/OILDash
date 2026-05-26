"use client";

import {

  IconBell,
  IconMoon,
  IconSun,
  IconSearch,
  IconAlertTriangle,
  IconCpu,
  IconCommand,
  IconClock,
  IconUserCircle

} from "@tabler/icons-react";

import {

  useTheme

} from "next-themes";

export function Topbar() {

  const {
    theme,
    setTheme
  } = useTheme();

  const currentTime =
    new Date().toLocaleTimeString(
      "en-IN",
      {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }
    );

  return (

    <header
      className="
        relative
        z-20
        flex
        h-[72px]
        items-center
        justify-between
        border-b
        border-border
        bg-topbar
        px-5
        font-mono
      "
    >

      {/* EDGE ACCENTS */}

      <div
        className="
          absolute
          bottom-0
          left-0
          h-px
          w-10
          bg-primary
        "
      />

      <div
        className="
          absolute
          bottom-0
          right-0
          h-px
          w-10
          bg-primary
        "
      />

      {/* LEFT */}

      <div
        className="
          flex
          items-center
          gap-3
        "
      >

        <div
          className="
            hidden
            xl:flex
            h-10
            items-center
            border
            border-primary-border
            bg-primary-soft
            px-3
            text-[10px]
            font-black
            tracking-[0.18em]
            text-primary
          "
        >

          LIVE-MATRIX

        </div>

        <TopStat
          icon={
            <IconCpu size={14} />
          }
          value="12"
          label="DEVICES"
        />

        <TopStat
          icon={
            <IconAlertTriangle
              size={14}
            />
          }
          value="04"
          label="CRITICAL"
          danger
        />

      </div>

      {/* CENTER */}

      <div
        className="
          mx-6
          flex-1
          max-w-xl
        "
      >

        <div
          className="
            relative
            flex
            h-10
            items-center
            gap-3
            border
            border-border
            bg-surface-2
            px-4
            transition-colors
            focus-within:border-primary-border
            hover:border-border-strong
          "
        >

          {/* SEARCH DECOR */}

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

          <IconSearch
            size={15}
            className="
              text-primary
            "
          />

          <input
            placeholder="
              SEARCH SITES / DEVICES
            "
            className="
              w-full
              bg-transparent
              text-[11px]
              font-bold
              tracking-[0.16em]
              text-foreground
              uppercase
              outline-none
              placeholder:text-muted
            "
          />

          <div
            className="
              flex
              h-5
              items-center
              gap-1
              border
              border-border
              bg-surface-1
              px-1.5
              text-[9px]
              font-bold
              text-muted
            "
          >

            <IconCommand
              size={9}
            />

            K

          </div>

        </div>

      </div>

      {/* RIGHT */}

      <div
        className="
          flex
          items-center
          gap-2
        "
      >

        {/* CLOCK */}

        <div
          className="
            flex
            h-10
            items-center
            gap-3
            border
            border-border
            bg-surface-1
            px-3
          "
        >

          <IconClock
            size={14}
            className="
              text-primary
            "
          />

          <div
            className="
              flex
              flex-col
            "
          >

            <span
              className="
                text-[9px]
                font-bold
                tracking-[0.14em]
                text-muted
              "
            >

              SYSTEM_TIME

            </span>

            <span
              className="
                text-[11px]
                font-black
                tracking-[0.08em]
              "
            >

              {currentTime}

            </span>

          </div>

        </div>

        {/* USER */}

        <div
          className="
            hidden
            md:flex
            h-10
            items-center
            gap-3
            border
            border-border
            bg-surface-1
            px-3
          "
        >

          <IconUserCircle
            size={16}
            className="
              text-muted
            "
          />

          <div
            className="
              flex
              flex-col
            "
          >

            <span
              className="
                text-[9px]
                font-bold
                tracking-[0.14em]
                text-muted
              "
            >

              OPERATOR

            </span>

            <span
              className="
                max-w-[120px]
                truncate
                text-[11px]
                font-black
              "
            >

              K. SOLANKI

            </span>

          </div>

        </div>

        {/* ALERTS */}

        <button
          className="
            relative
            flex
            h-10
            w-10
            items-center
            justify-center
            border
            border-border
            bg-surface-1
            text-foreground
            transition-colors
            hover:border-primary-border
            hover:bg-primary-soft
            hover:text-primary
          "
        >

          <IconBell
            size={15}
          />

          <span
            className="
              absolute
              right-2
              top-2
              h-1.5
              w-1.5
              bg-primary
            "
          />

        </button>

        {/* THEME */}

        <button
          onClick={() =>

            setTheme(
              theme === "dark"
                ? "light"
                : "dark"
            )

          }
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            border
            border-border
            bg-surface-1
            text-primary
            transition-colors
            hover:border-primary-border
            hover:bg-primary-soft
          "
        >

          {theme === "dark"
            ? <IconSun size={15} />
            : <IconMoon size={15} />
          }

        </button>

      </div>

    </header>

  );

}

interface TopStatProps {

  icon:
    React.ReactNode;

  value:
    string;

  label:
    string;

  danger?:
    boolean;

}

function TopStat({

  icon,
  value,
  label,
  danger

}: TopStatProps) {

  return (

    <div
      className={`
        relative
        flex
        h-10
        min-w-[100px]
        items-center
        gap-3
        border
        px-3
        bg-surface-1
        ${
          danger
            ? "border-danger-border bg-danger-soft"
            : "border-border"
        }
      `}
    >

      <div
        className={
          danger
            ? "text-danger"
            : "text-muted"
        }
      >

        {icon}

      </div>

      <div
        className="
          flex
          flex-col
        "
      >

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

        <span
          className="
            text-[11px]
            font-black
            tracking-[0.08em]
          "
        >

          {value}

        </span>

      </div>

    </div>

  );

}