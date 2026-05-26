export interface DashboardSite {

  id: string;

  code: string;

  name: string;

  latitude?: number | null;

  longitude?: number | null;

  totalDevices: number;

  onlineDevices: number;

  offlineDevices: number;

  faultedDevices: number;

  activeAlarms: number;

  activeChannelFaults: number;

  healthScore?: number | null;

  isActive?: boolean;

}

export interface DashboardSummary {

  totalSites: number;

  totalDevices: number;

  onlineDevices: number;

  offlineDevices: number;

  faultedDevices: number;

  activeAlarms: number;

  activeChannelFaults: number;

}

export interface DashboardGlobalResponse {

  summary: DashboardSummary;

  sites: DashboardSite[];

  criticalDevices: {

    site: string;

    device: string;

    alarmCount: number;

  }[];

  recentEvents: unknown[];

}