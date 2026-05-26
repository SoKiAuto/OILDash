import DashboardShell
from "@/components/dashboard/DashboardShell";

import DashboardGrid
from "@/components/dashboard/DashboardGrid";

import KPIGrid
from "@/components/dashboard/KPIGrid";

import GlobalSiteMap
from "@/components/dashboard/GlobalSiteMap";

import RecentEventsPanel
from "@/components/dashboard/RecentEventsPanel";

import SiteStatusPanel
from "@/components/dashboard/SiteStatusPanel";

import CriticalInsightsPanel
from "@/components/dashboard/CriticalInsightsPanel";

import {

  getGlobalDashboard

} from "@/services/api/dashboard.api";

import { Site }
from "@/types/site";

export default async function
DashboardPage() {

  const data =
    await getGlobalDashboard();

  return (

    <DashboardShell>

      <DashboardGrid

        top={

         <KPIGrid
  data={{
    totalSites:
      data.summary.totalSites,

    totalDevices:
      data.summary.totalDevices,

    onlineDevices:
      data.summary.onlineDevices,

    totalAlarms:
      data.summary.activeAlarms,

    totalFaults:
      data.summary.activeChannelFaults,

    totalTags: 0
  }}

  sites={data.sites as Site[]}
/>

        }

       left={

  <SiteStatusPanel

    sites={data.sites as Site[]}

  />

}

        center={

          <GlobalSiteMap

            sites={data.sites as Site[]}

          />

        }

    right={

  <CriticalInsightsPanel

    criticalDevices={data.criticalDevices}

  />

}

        bottom={

          <RecentEventsPanel />

        }

      />

    </DashboardShell>

  );

}