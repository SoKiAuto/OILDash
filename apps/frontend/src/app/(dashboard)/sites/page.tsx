import {

  getGlobalDashboard

} from "@/services/api/dashboard.api";

import {

  SiteGridCard

} from "@/components/sites/site-grid-card";

import {

  SiteOverviewStrip

} from "@/components/sites/site-overview-strip";

import {

  SiteSummary

} from "@/types/dashboard";

export default async function SitesPage() {

  const data =
    await getGlobalDashboard();

  return (

    <div
      className="
        min-h-full
        bg-background
        p-8
        font-mono
      "
    >

      <div
        className="
          mx-auto
          max-w-[1800px]
          space-y-8
        "
      >

        {/* HEADER */}

        <div
          className="
            flex
            items-end
            justify-between
            border-b
            border-border/60
            pb-5
          "
        >

          <div>

            <div
              className="
                text-[10px]
                font-black
                tracking-[0.28em]
                text-primary
              "
            >

              OIL_INDIA_OPERATIONAL_GRID

            </div>

            <h1
              className="
                mt-2
                text-3xl
                font-black
                tracking-tight
              "
            >

              SITE OPERATIONS MATRIX

            </h1>

            <p
              className="
                mt-3
                max-w-2xl
                text-xs
                uppercase
                tracking-[0.14em]
                text-muted
              "
            >

              Centralized refinery telemetry,
              compressor diagnostics,
              and operational monitoring nodes.

            </p>

          </div>

          <div
            className="
              border
              border-border
              bg-surface-1
              px-4
              py-3
            "
          >

            <div
              className="
                text-[9px]
                font-black
                tracking-[0.16em]
                text-muted
              "
            >

              TOTAL_OPERATIONAL_SITES

            </div>

            <div
              className="
                mt-2
                text-2xl
                font-black
                tracking-tight
              "
            >

              {data.sites.length
                .toString()
                .padStart(2, "0")
              }

            </div>

          </div>

        </div>

        {/* OVERVIEW STRIP */}

        <SiteOverviewStrip
          data={data.summary}
        />

        {/* GRID */}

        <div
          className="
            grid
            gap-6
            md:grid-cols-2
            xl:grid-cols-3
            2xl:grid-cols-4
          "
        >

          {data.sites.map(
            (
              site: SiteSummary
            ) => (

              <SiteGridCard
                key={site.id}
                site={site}
              />

            )
          )}

        </div>

      </div>

    </div>

  );

}