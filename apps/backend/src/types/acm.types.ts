export interface LiveTag {

  tag: string;

  label: string;

  value: number | null;

  raw: number | null;

  unit?: string;

  type?: string;

  alarmLow?: boolean;

  alarmHigh?: boolean;

  faultLow?: boolean;

  faultHigh?: boolean;

  timestamp: string;

}