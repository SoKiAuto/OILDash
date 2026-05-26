import {
  AppDock
} from "./app-dock";

import {
  Topbar
} from "./topbar";

import {
  AlarmBanner
} from "./alarm-banner";

export function AppShell({

  children

}: {

  children:
    React.ReactNode;

}) {

  return (

    <div
      className="
        flex
        h-screen
        overflow-hidden
        bg-background
        text-foreground
      "
    >

      {/* LEFT COMMAND DOCK */}

      <AppDock />

      {/* RIGHT WORKSPACE */}

      <div
        className="
          flex
          flex-1
          flex-col
          overflow-hidden
        "
      >

        {/* TOP TELEMETRY BAR */}

        <Topbar />

        {/* OPERATIONAL WORKSPACE */}

        <main
          className="
            relative
            flex-1
            overflow-auto
          "
        >

          {/* INNER FRAME */}

          <div
            className="
              min-h-full
              border-l
              border-border/40
              bg-background
            "
          >

            {children}

          </div>

        </main>

        {/* BOTTOM EVENT RAIL */}

        <AlarmBanner />

      </div>

    </div>

  );

}