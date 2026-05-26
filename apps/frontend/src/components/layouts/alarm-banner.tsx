"use client";

import {

  IconAlertTriangle,
  IconRadioactive,
  IconBolt,
  IconClock

} from "@tabler/icons-react";

export function AlarmBanner() {

  return (

    <div
      className="
        relative
        flex
        h-14
        shrink-0
        items-center
        justify-between
        border-t
        border-primary/30
        bg-black/40
        px-6
        font-mono
        overflow-hidden
      "
    >

      {/* SCAN LINE */}

      <div
        className="
          absolute
          inset-x-0
          top-0
          h-[1px]
          bg-primary
          animate-pulse
        "
      />

      {/* LEFT */}

      <div
        className="
          flex
          items-center
          gap-6
          text-[11px]
          font-bold
          tracking-[0.18em]
        "
      >

        {/* CRITICAL */}

        <div
          className="
            flex
            items-center
            gap-2
            text-primary
          "
        >

          <IconAlertTriangle
            size={14}
            className="
              animate-pulse
            "
          />

          <span>

            CRITICAL_EVENTS:
            04

          </span>

        </div>

        {/* ACTIVE */}

        <div
          className="
            flex
            items-center
            gap-2
            text-warning
          "
        >

          <IconRadioactive
            size={14}
          />

          <span>

            ACTIVE_ALARMS:
            12

          </span>

        </div>

        {/* ONLINE */}

        <div
          className="
            flex
            items-center
            gap-2
            text-success
          "
        >

          <IconBolt
            size={14}
          />

          <span>

            LIVE_STREAM:
            ACTIVE

          </span>

        </div>

      </div>

      {/* RIGHT */}

      <div
        className="
          flex
          items-center
          gap-2
          text-[10px]
          font-bold
          tracking-[0.16em]
          text-muted
        "
      >

        <IconClock
          size={12}
        />

        EVENT_MATRIX_ACTIVE

      </div>

    </div>

  );

}