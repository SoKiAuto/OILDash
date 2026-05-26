import {
  AppDock
} from "@/components/layouts/app-dock";

import {
  Topbar
} from "@/components/layouts/topbar";

export default function DashboardLayout({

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

      <AppDock />

      <div
        className="
          flex
          flex-1
          flex-col
        "
      >

        <Topbar />

        <main
          className="
            flex-1
            overflow-auto
            p-8
          "
        >

          {children}

        </main>

      </div>

    </div>

  );

}