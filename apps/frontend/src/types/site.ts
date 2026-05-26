export interface Site {

  id: string;

  code: string;

  name: string;

  region?: string;

  latitude?: number;

  longitude?: number;

  healthScore?: number;

  isActive?: boolean;

  totalDevices: number;

  totalTags?: number;

  onlineDevices?: number;

  offlineDevices?: number;

  activeAlarms?: number;

  activeChannelFaults?: number;

}