export function parseAlarmState(
  state: any
) {

  const value =
    Number(state || 0);

  return {

    low:
      value === 1,

    high:
      value === 2

  };

}

// =====================================
// RAW ADC -> mA
// =====================================

function rawToMilliamp(
  raw: number
) {

  return Number(
    (
      (raw / 4095) * 20
    ).toFixed(2)
  );

}

// =====================================
// PARSE VALUE
// =====================================

function parseValue(
  value: any
) {

  // BOOLEAN
  if (
    value === "true" ||
    value === "false"
  ) {

    return value === "true";

  }

  // NUMBER
  const num =
    Number(value);

  if (!isNaN(num)) {

    return num;

  }

  // STRING
  return String(value ?? "");

}

// =====================================
// BUILD LIVE TAG
// =====================================

export function buildLiveTag({

  metadata,
  live

}: any) {

  const alarm =
    parseAlarmState(
      live?.A
    );

  const fault =
    parseAlarmState(
      live?.F
    );

  // =====================================
  // RAW
  // =====================================

  const raw =
    Number(
      live?.Raw || 0
    );

  // =====================================
  // mA
  // =====================================

  const milliamp =
    rawToMilliamp(raw);

  // =====================================
  // CHANNEL FAULT
  // =====================================

  let channelFault = false;

  if (
    metadata.type ===
    "analog_input"
  ) {

    if (
      milliamp < 3 ||
      milliamp > 21
    ) {

      channelFault = true;

    }

  }

  // =====================================
  // PARSE VALUE
  // =====================================

  const parsedValue =
    parseValue(
      live?.Val
    );

  // =====================================
  // RETURN
  // =====================================

  return {

    tag:
      metadata.tag,

    terminal:
      metadata.terminal,

    channel:
      metadata.channel,

    label:
      metadata.label,

    unit:
      metadata.unit,

    type:
      metadata.type,

    category:
      metadata.category,

    sensor:
      metadata.sensor,

    sensorType:
      metadata.sensorType,

    channelType:
      metadata.channelType,

    // =========================
    // VALUES
    // =========================

    value:
      typeof parsedValue ===
      "number"
        ? parsedValue
        : null,

    valueString:
      typeof parsedValue ===
      "string"
        ? parsedValue
        : typeof parsedValue ===
          "boolean"
        ? String(parsedValue)
        : null,

    raw,

    milliamp,

    channelFault,

    // =========================
    // ENGINEERING
    // =========================

    rangeLow:
      metadata.rangeLow,

    rangeHigh:
      metadata.rangeHigh,

    gaugeLow:
      metadata.gaugeLow,

    gaugeHigh:
      metadata.gaugeHigh,

    lowAlarm:
      metadata.lowAlarm,

    highAlarm:
      metadata.highAlarm,

    lowSafety:
      metadata.lowSafety,

    highSafety:
      metadata.highSafety,

    lowLimit:
      metadata.lowLimit,

    highLimit:
      metadata.highLimit,

    filter:
      metadata.filter,

    decimals:
      metadata.decimals,

    // =========================
    // ALARM
    // =========================

    alarmState:
      Number(
        live?.A || 0
      ),

    lowAlarmActive:
      alarm.low,

    highAlarmActive:
      alarm.high,

    alarm:
      alarm.low ||
      alarm.high,

    // =========================
    // FAULT
    // =========================

    faultState:
      Number(
        live?.F || 0
      ),

    lowFaultActive:
      fault.low,

    highFaultActive:
      fault.high,

    fault:
      fault.low ||
      fault.high ||
      channelFault,

    // =========================
    // ENABLE
    // =========================

    hiAlarmEnabled:
      live?.HiArm === "1",

    loAlarmEnabled:
      live?.LoArm === "1",

    timestamp:
      new Date()
        .toISOString()

  };

}