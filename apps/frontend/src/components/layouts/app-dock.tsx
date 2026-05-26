"use client";

import Link from "next/link";

import Image from "next/image";

import { usePathname } from "next/navigation";

import { useTheme } from "next-themes";

import {

  IconMenu2,
  IconX,
  IconActivityHeartbeat

} from "@tabler/icons-react";

import {

  navigation

} from "@/config/navigation";

import {

  useUIStore

} from "@/store/ui.store";

export function AppDock() {

  const pathname =
    usePathname();

  const { theme } =
    useTheme();

  const {

    sidebarExpanded,
    toggleSidebar

  } = useUIStore();

  return (

    <aside
      className={`
        relative
        z-30
        flex
        h-screen
        flex-col
        justify-between
        border-r
        border-border
        bg-sidebar
        transition-all
        duration-300
        ${
          sidebarExpanded
            ? "w-[270px]"
            : "w-[88px]"
        }
      `}
    >

      {/* FRAME ACCENTS */}

      <div
        className="
          absolute
          bottom-0
          right-0
          h-10
          w-px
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

      {/* TOP */}

      <div>

        {/* HEADER */}

        <div
          className="
            flex
            h-[72px]
            items-center
            justify-between
            border-b
            border-border
            px-4
          "
        >

          {/* BRAND */}

          <div
            className={`
              flex
              items-center
              ${
                sidebarExpanded
                  ? "gap-3"
                  : "mx-auto"
              }
            `}
          >

            <div
              className="
                relative
                flex
                h-12s
                w-12
                items-center
                justify-center
                border
                border-border
                bg-surface-1
              "
            >

              <div
                className="
                  absolute
                  left-0
                  top-0
                  h-full
                  w-px
                  bg-primary
                "
              />

              <Image
                src={
                  theme === "dark"
                    ? "/logos/oil-light.png"
                    : "/logos/oil-dark.png"
                }
                alt="OIL Logo"
                width={38}
                height={38}
                className="
                  object-contain
                "
              />

            </div>

            {sidebarExpanded && (

              <div
                className="
                  flex
                  flex-col
                  font-mono
                "
              >

                <span
                  className="
                    text-[10px]
                    font-black
                    tracking-[0.18em]
                    text-primary
                  "
                >

                  OIL INDIA LTD

                </span>

                <span
                  className="
                    text-sm
                    font-black
                    tracking-[0.08em]
                    text-foreground
                  "
                >

                  CENTRAL NODE

                </span>

              </div>

            )}

          </div>

          {/* TOGGLE */}

          {sidebarExpanded && (

            <button
              onClick={
                toggleSidebar
              }
              className="
                flex
                h-8
                w-8
                items-center
                justify-center
                border
                border-border
                bg-surface-1
                text-muted
                transition-colors
                hover:border-primary
                hover:text-primary
              "
            >

              <IconX
                size={14}
              />

            </button>

          )}

        </div>

        {/* NAV */}

        <nav
          className="
            mt-6
            space-y-1
            px-3
          "
        >

          {!sidebarExpanded && (

            <button
              onClick={
                toggleSidebar
              }
              className="
                mb-4
                flex
                w-full
                justify-center
                border
                border-border
                bg-surface-1
                py-2
                text-muted
                transition-colors
                hover:border-primary
                hover:text-primary
              "
            >

              <IconMenu2
                size={16}
              />

            </button>

          )}

 {navigation.map((group) => (

  <div
    key={group.section}
    className="
      space-y-1
    "
  >

    {/* SECTION LABEL */}

    {sidebarExpanded && (

      <div
        className="
          mb-1
          mt-4
          px-2
          text-[9px]
          font-black
          uppercase
          tracking-[0.22em]
          text-primary/70
        "
      >

        {group.section}

      </div>

    )}

    {/* NAV ITEMS */}

    {group.items.map((item) => {

      const Icon =
        item.icon;

      const active =
        pathname === item.href;

      return (

        <Link
          key={item.href}
          href={item.href}
          className={`
            group
            relative
            flex
            items-center
            overflow-hidden
            border
            transition-all
            duration-300

            ${
              sidebarExpanded
                ? "gap-2.5 px-2.5 py-2"
                : "justify-center py-2"
            }

            ${
              active
                ? `
                  border-primary/60
                  bg-primary-soft
                  text-primary
                `
                : `
                  border-transparent
                  text-muted
                  hover:border-border
                  hover:bg-surface-1
                  hover:text-foreground
                `
            }
          `}
        >

          {/* ACTIVE SIDE EDGE */}

          <div
            className={`
              absolute
              left-0
              top-0
              h-full
              w-[2px]
              transition-all
              duration-300

              ${
                active
                  ? "bg-primary"
                  : "bg-transparent group-hover:bg-primary/30"
              }
            `}
          />

          {/* TOP TECH LINE */}

          <div
            className={`
              absolute
              left-0
              top-0
              h-px
              transition-all
              duration-300

              ${
                active
                  ? "w-full bg-primary/30"
                  : "w-0 bg-primary/20 group-hover:w-full"
              }
            `}
          />

          {/* ACTIVE SCAN TEXTURE */}

          {active && (

            <div
              className="
                absolute
                inset-0
                opacity-[0.04]
                pointer-events-none
              "
              style={{
                backgroundImage:
                  "linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.5) 50%, transparent 100%)",
                backgroundSize:
                  "100% 6px"
              }}
            />

          )}

          {/* ICON */}

          <div
            className={`
              relative
              z-10
              transition-colors
              duration-300

              ${
                active
                  ? "text-primary"
                  : "text-muted group-hover:text-primary"
              }
            `}
          >

            <Icon
              size={18}
              stroke={
                active
                  ? 2.3
                  : 1.8
              }
            />

          </div>

          {/* LABEL */}

          {sidebarExpanded && (

            <div
              className="
                relative
                z-10
                flex
                flex-1
                items-center
                justify-between
              "
            >

              <span
                className="
                  text-[11px]
                  font-bold
                  uppercase
                  tracking-[0.16em]
                "
              >

                {item.label}

              </span>

              {active && (

                <div
                  className="
                    h-1.5
                    w-1.5
                    bg-primary
                  "
                />

              )}

            </div>

          )}

        </Link>

      );

    })}

  </div>

))}

        </nav>

      </div>

 {/* FOOTER */}

<div
  className="
    border-t
    border-border
    p-3
  "
>

  <div
    className="
      relative
      flex
      items-center
      justify-between
      border
      border-border
      bg-surface-1
      px-3
      py-2
      font-mono
    "
  >

    {/* LEFT EDGE */}

    <div
      className="
        absolute
        left-0
        top-0
        h-full
        w-px
        bg-primary
      "
    />

    {/* LEFT */}

    <div
      className="
        flex
        items-center
        gap-2
        min-w-0
      "
    >

      <div
        className="
          flex
          h-7
          w-7
          items-center
          justify-center
          border
          border-border
          bg-surface-2
          text-primary
        "
      >

        <IconActivityHeartbeat
          size={14}
        />

      </div>

      {sidebarExpanded && (

        <div
          className="
            flex
            flex-col
            leading-none
          "
        >

          <span
            className="
              text-[9px]
              font-black
              tracking-[0.14em]
              text-foreground
            "
          >

            TELEMETRY

          </span>

          <span
            className="
              mt-1
              text-[8px]
              font-bold
              tracking-[0.12em]
              text-success
            "
          >

            LINK_ACTIVE

          </span>

        </div>

      )}

    </div>

    {/* RIGHT */}

    {sidebarExpanded && (

      <div
        className="
          flex
          items-center
          gap-1.5
        "
      >

        <div
          className="
            h-1.5
            w-1.5
            animate-pulse
            bg-success
          "
        />

        <span
          className="
            text-[8px]
            font-black
            tracking-[0.14em]
            text-muted
          "
        >

          ONLINE

        </span>

      </div>

    )}

  </div>

</div>

    </aside>

  );

}