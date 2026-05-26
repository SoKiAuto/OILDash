import {

  IconLayoutDashboard,
  IconBuildingFactory2,
  IconCpu,
  IconBellRinging,
  IconChartBar,
  IconReportAnalytics,
  IconSettings,
  IconActivityHeartbeat,
  IconTopologyStar3,
  IconDatabaseCog,
  IconShieldHalfFilled,
  IconRadar2,
  IconTimelineEvent,
  IconMailBolt,
  IconServerCog

} from "@tabler/icons-react";

export const navigation = [

  /* =========================================
     GLOBAL OPERATIONS
  ========================================= */

  {
    section: "GLOBAL_OPERATIONS",

    items: [

      {
        label: "Overview",
        href: "/dashboard",
        icon: IconLayoutDashboard
      },

      {
        label: "Sites",
        href: "/sites",
        icon: IconBuildingFactory2
      },

      {
        label: "Devices",
        href: "/devices",
        icon: IconCpu
      },

      {
        label: "Live Matrix",
        href: "/live",
        icon: IconActivityHeartbeat
      }

    ]
  },

  /* =========================================
     MONITORING & EVENTS
  ========================================= */

  {
    section: "MONITORING",

    items: [

      {
        label: "Alarms",
        href: "/alarms",
        icon: IconBellRinging
      },

      {
        label: "Event Timeline",
        href: "/events",
        icon: IconTimelineEvent
      },

      {
        label: "Analytics",
        href: "/analytics",
        icon: IconChartBar
      }

    ]
  },

  /* =========================================
     REPORTING & DATA
  ========================================= */

  {
    section: "DATA_SYSTEMS",

    items: [

      {
        label: "Reports",
        href: "/reports",
        icon: IconReportAnalytics
      },

      {
        label: "Historian",
        href: "/historian",
        icon: IconDatabaseCog
      },

      {
        label: "Mail Engine",
        href: "/mail-engine",
        icon: IconMailBolt
      }

    ]
  },

  /* =========================================
     PLATFORM CONTROL
  ========================================= */

  {
    section: "CONTROL_CORE",

    items: [

      {
        label: "Network",
        href: "/network",
        icon: IconTopologyStar3
      },

      {
        label: "Security",
        href: "/security",
        icon: IconShieldHalfFilled
      },

      {
        label: "Configuration",
        href: "/configuration",
        icon: IconSettings
      }

    ]
  }

];