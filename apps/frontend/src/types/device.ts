export interface DeviceSummary {

  id:
    string;

  name:
    string;

  type?:
    string;

  siteId?:
    string;

  siteName?:
    string;

  online?:
    boolean;

  activeAlarms?:
    number;

  ioChannels?:
    number;

  historianEnabled?:
    boolean;

  lastCommunication?:
    string;

}