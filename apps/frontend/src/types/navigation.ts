export interface DeviceNode {

  id: string;

  name: string;

  code: string;

  online?: boolean;

  alarm?: boolean;

}

export interface SiteNode {

  id: string;

  name: string;

  code: string;

  devices: DeviceNode[];

}