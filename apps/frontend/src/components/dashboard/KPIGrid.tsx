"use client";

import GlobalKPICard
from "./GlobalKPICard";

import {
  Site
} from "@/types/site";

import {
  useDashboardStore
} from "@/store/dashboard.store";

interface Props {

  data: {

    totalSites: number;

    totalDevices: number;

    onlineDevices: number;

    totalAlarms: number;

    totalFaults: number;

    totalTags: number;

  };

  sites: Site[];

}

export default function
KPIGrid({

  data,
  sites

}: Props) {

  const {

    selectedSiteId

  } = useDashboardStore();

  const selectedSite =
    sites.find(

      (x) =>
        x.id ===
        selectedSiteId

    );

  const totalTags =
    selectedSite

      ?

      selectedSite.totalTags || 0

      :

      sites.reduce(

        (sum, site) =>

          sum +

          (site.totalTags || 0),

        0

      );

  return (

    <div
      className="

      grid
      h-full

      grid-cols-6

      gap-3

      p-1

      "
    >

      <GlobalKPICard
        title="Sites"
        value={

          selectedSite

            ? 1

            : data.totalSites

        }
      />

      <GlobalKPICard
        title="Devices"
        value={

          selectedSite

            ?

            selectedSite.totalDevices

            :

            data.totalDevices

        }
        status="info"
      />

      <GlobalKPICard
        title="Online"
        value={

          selectedSite

            ?

            selectedSite.onlineDevices || 0

            :

            data.onlineDevices

        }
        status="success"
      />

      <GlobalKPICard
        title="Alarms"
        value={

          selectedSite

            ?

            selectedSite.activeAlarms || 0

            :

            data.totalAlarms

        }
        status="danger"
      />

      <GlobalKPICard
        title="Faults"
        value={

          selectedSite

            ?

            selectedSite.activeChannelFaults || 0

            :

            data.totalFaults

        }
        status="warning"
      />

      <GlobalKPICard
        title="Tags"
        value={totalTags}
      />

    </div>

  );

}